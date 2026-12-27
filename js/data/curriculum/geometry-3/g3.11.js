// Geometry III · curriculum/packets/G3.11.md and tools/curriculum/verify/g3_11.py
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["geometry-3/G3.11"] = {
  title: "Advanced Solid Geometry and Spatial Reasoning",
  opening: {
    body: String.raw`Six numbers are proposed as the edges of a tetrahedron $ABCD$: $AB=AC=AD=BC=BD=1$ and $CD=x$. Every face passes the triangle inequality as long as $x<2$, since the faces $ACD$ and $BCD$ have sides $1$, $1$, $x$ and the other two are equilateral. Is there a solid for every such $x$?

{{item:c-open}}

The faces $ABC$ and $ABD$ are rigid, and they can only turn about their common edge $AB$ ({{ref:fig:open}}). Each of $C$ and $D$ stays on a circle of radius $\tfrac{\sqrt3}2$ about the line $AB$, centered at the midpoint of $AB$, so $CD$ is at most the sum $\sqrt3$ of the two radii. It equals $\sqrt3$ only when the two triangles lie flat on opposite sides of $AB$. Data that pass every face test can still describe no solid. The faces are four separate conditions, and a solid needs the four faces to close up together.

{{fig:open}}

In Geometry II a solid was given, usually in coordinates, and the triple product measured it. This chapter starts from six distances and no coordinates. Section 1 recovers every dot product from the distances and rebuilds the solid. Section 2 turns the reconstruction into a test: a Gram determinant decides whether the data describe a solid, a flat figure or nothing at all. Section 3 places the incenter and circumcenter, and uses a box for tetrahedra whose opposite edges are equal. Section 4 relates face areas, dihedral angles and volume. Sections 5 and 6 compute volumes from cross-sections, by Cavalieri's principle and by the prismatoid formula. Section 7 proves bounds for packings with supporting planes, the spatial form of the bound and witness of Chapter G3.10. Section 8 reconstructs a solid from data that do not fix the signs of its dot products.

### From Geometry II to Geometry III

Geometry II gave the dot product and its angles (G2.13.2), projections (G2.13.3), the cross and triple products with the volume of a tetrahedron (G2.14.2), distances and angles in space (G2.14.3), sections and nets (G2.14.4), and frustums and inscribed spheres (G2.14.5). Algebra II gave matrices and determinants (A2.21.1–2, A2.21.7). There the solid was always given. Here the question comes first: does a solid with these measurements exist, and what do its measurements force? The answers use only dot products and the triple product, organized into one matrix.

### What you need

- The law of cosines in vector form, $|\mathbf u-\mathbf v|^2=|\mathbf u|^2-2\,\mathbf u\cdot\mathbf v+|\mathbf v|^2$ (G2.7.5, G2.13.2).
- The triple product and the volume $\tfrac16|\mathbf u\cdot(\mathbf v\times\mathbf w)|$ of a tetrahedron (G2.14.2), and the height of a point above a face (G2.14.3).
- Determinants of $3\times3$ matrices, and $\det(MN)=\det M\det N$ (A2.21.7).
- Frustums, inscribed spheres and $r=\tfrac{3V}S$ (G2.14.5); signed division and weights (G3.2.1).
- Bounds with witnesses and repeated roots (G3.10.3–5, G3.10.8).`
  },
  sections: {
    "G3.11.1": {
      body: String.raw`A tetrahedron has six edges. Put the origin at $A$ and let $\mathbf u=\overrightarrow{AB}$, $\mathbf v=\overrightarrow{AC}$, $\mathbf w=\overrightarrow{AD}$. Three of the edges are the lengths $|\mathbf u|$, $|\mathbf v|$, $|\mathbf w|$, and the other three are $|\mathbf v-\mathbf u|=BC$, $|\mathbf w-\mathbf u|=BD$, $|\mathbf w-\mathbf v|=CD$.

### Dot products from distances

Expanding $|\mathbf v-\mathbf u|^2$ gives every dot product.

:::lemma polar | Dot products from lengths | ; polarization
For edges $\mathbf u=\overrightarrow{AB}$ and $\mathbf v=\overrightarrow{AC}$ from a common vertex,
$$\mathbf u\cdot\mathbf v=\tfrac12\left(AB^2+AC^2-BC^2\right).$$
:::

This is the law of cosines with $\mathbf u\cdot\mathbf v=AB\cdot AC\cos\angle BAC$ written in, and it holds for any three points. Applied three times it gives the __Gram matrix__ of the three edges at $A$:
$$G=\begin{pmatrix}\mathbf u\cdot\mathbf u&\mathbf u\cdot\mathbf v&\mathbf u\cdot\mathbf w\\\mathbf v\cdot\mathbf u&\mathbf v\cdot\mathbf v&\mathbf v\cdot\mathbf w\\\mathbf w\cdot\mathbf u&\mathbf w\cdot\mathbf v&\mathbf w\cdot\mathbf w\end{pmatrix}.$$
All nine entries come from the six distances, and any length or angle of the solid is a combination of them. For instance, the squared distance between the midpoints of $AB$ and $CD$ is $\tfrac14|\mathbf v+\mathbf w-\mathbf u|^2$, which the entries of $G$ give at once.

{{item:c-polar}}

### Rebuilding the solid

The Gram matrix also gives coordinates. Put $B$ on the $x$-axis, $C$ in the $xy$-plane and $D$ anywhere.

- $B=(b,0,0)$ with $b=AB$.
- $C=(c_1,c_2,0)$: the first coordinate is the projection $c_1=\dfrac{\mathbf u\cdot\mathbf v}{b}$, and $c_2=\sqrt{AC^2-c_1^2}$, positive by choice.
- $D=(d_1,d_2,d_3)$: $d_1=\dfrac{\mathbf u\cdot\mathbf w}{b}$, then $c_1d_1+c_2d_2=\mathbf v\cdot\mathbf w$ gives $d_2$, and $d_3=\pm\sqrt{AD^2-d_1^2-d_2^2}$.

Each step divides by something that must not be $0$, and takes a square root of something that must not be negative. Dividing by $b$ needs $A\ne B$. Dividing by $c_2$ needs $c_2\neq0$, that is, $A$, $B$, $C$ not collinear: the first face must not collapse. If it does, relabel so that the first three points span a triangle, or, if no three do, the points are on a line (Section 2). The last square root is where the data can fail, and its sign is the one real choice: $D$ above or below the plane $ABC$.

{{item:e-recon}}

{{item:c-flip}}

The two signs of $d_3$ give mirror images, which have the same six distances and the same volume. Otherwise every choice was forced. So six distances determine a tetrahedron up to congruence and reflection, if they determine one at all.

### Using the dot products directly

Often the coordinates are not needed. A length, an angle or a volume that the problem asks for is a combination of the entries of $G$, and the polarization lemma supplies them.

{{item:e-amc15}}

{{item:e-aime89}}

### Practice

{{item:p-pumac13}}

{{item:p-amc24b}}

{{item:p-aime21}}

{{item:p-smt25}}`
    },
    "G3.11.2": {
      body: String.raw`Section 1 rebuilt the solid one coordinate at a time. This section packages the whole computation into one determinant, which gives the volume and decides whether the data describe a solid at all.

### The determinant of the Gram matrix

Let $M$ be the matrix whose columns are $\mathbf u$, $\mathbf v$, $\mathbf w$. Its determinant is the triple product, $\det M=\mathbf u\cdot(\mathbf v\times\mathbf w)$, and $|\det M|$ is the volume of the parallelepiped on the three edges (G2.14.2). The entry in row $i$ and column $j$ of $M^{\mathsf T}M$ is the dot product of the $i$th and $j$th columns, so $M^{\mathsf T}M=G$, and since a matrix and its transpose have the same determinant,
$$\det G=\det\left(M^{\mathsf T}\right)\det M=(\det M)^2.$$

:::theorem gram | Volume from the Gram matrix | ; Gram volume
Let $G$ be the Gram matrix of the edges $\mathbf u$, $\mathbf v$, $\mathbf w$ at a vertex of a tetrahedron. Then the parallelepiped on these edges has squared volume $\det G$, and the tetrahedron has
$$V^2=\frac{\det G}{36}.$$
:::

The coordinates of Section 1 give the same result. In them the columns are $(b,0,0)$, $(c_1,c_2,0)$, $(d_1,d_2,d_3)$, so $M$ is upper triangular and
$$\det M=b\cdot c_2\cdot d_3.$$
The factor $b\,c_2$ is twice the area of triangle $ABC$ and $d_3$ is the height of $D$ above it. The $2\times2$ Gram matrix $G_2$ of $\mathbf u$ and $\mathbf v$ has $\det G_2=b^2c_2^2=4\,[ABC]^2$, so the height is a ratio of determinants:
$$d_3^2=\frac{\det G}{\det G_2}.$$

{{item:e-pilot}}

{{fig:pilot}}

### When the data describe a solid

The reconstruction succeeds exactly when its two square roots are of nonnegative numbers and the division is by a nonzero number. The first square root is $c_2^2=\det G_2/b^2$, and the second is $d_3^2=\det G/\det G_2$. This is the whole test.

:::theorem exists | Existence from six distances | existence criterion
Let six positive numbers be proposed as the distances among four points $A$, $B$, $C$, $D$, labeled so that $AB$, $AC$, $BC$ satisfy the strict triangle inequality, and let $G$ be the matrix built from them by the polarization formula. Then:
- if $\det G>0$, there are exactly two tetrahedra with these distances, mirror images of each other;
- if $\det G=0$, there is exactly one configuration up to congruence, and it is flat: the four points lie in a plane;
- if $\det G<0$, there are no four points with these distances.
:::

__Proof.__ The strict triangle inequality for $ABC$ makes $\det G_2=4[ABC]^2>0$, so $B$ and $C$ can be placed, and the formula for $d_2$ is defined. The last coordinate needs $d_3^2=\det G/\det G_2\ge0$. When it is positive there are two choices of sign, and when it is $0$ the point $D$ is in the plane $ABC$. Conversely, any four points with these distances have this Gram matrix, so if $\det G<0$ none exist. $\square$

The leading entries $b^2$, $\det G_2$, $\det G$ of the matrix must be positive, positive and nonnegative, in that order.

The criterion explains the opening question. The faces are triangles, so they test the $2\times2$ minors of the Gram matrices at the four vertices, but $\det G$ involves all six distances at once.

{{item:e-regular}}

{{fig:regular}}

{{item:c-r2}}

In {{ref:e-regular}} symmetry located the foot of the apex, and the Gram determinant only confirmed it. Without symmetry, the determinant is the quicker route. In the Practice, {{ref:p-short}} shortens one of the edges.

### Points on a line

If no three of the points span a triangle, the criterion cannot start, and every triple is collinear. Then all four points are on one line, since two of them fix the line and each other point is on it. Choose a longest distance, say $AB$. For a point $P$ on the line, $PA+PB=AB$ exactly when $P$ is between $A$ and $B$, and since no distance exceeds $AB$, every other point must be between them. Place $A$ at $0$ and $B$ at $AB$, put each other point at its distance from $A$, and test the remaining distances. The data are realizable exactly when these tests pass.

{{item:c-line}}

A triangle that passes with equality is a collinear triple. Every triple can pass, as in {{ref:c-line}}, while the four points together fail.

{{item:e-aime17}}

### Practice

{{item:p-ahsme73}}

{{item:p-ahsme88}}

{{item:p-short}}

{{item:p-collapse}}`
    },
    "G3.11.3": {
      body: String.raw`The Gram matrix measures a tetrahedron from one vertex. Many questions treat the four vertices alike: the point equidistant from the faces, the point equidistant from the vertices, a tetrahedron whose opposite edges are equal. This section gives each a frame suited to it.

### Heights as weights

In Section G3.2.1 a point of the plane was written with area coordinates, and its signed distance to a side was its weight times the opposite height. The same holds in space. Write $P=\alpha A+\beta B+\gamma C+\delta D$ with $\alpha+\beta+\gamma+\delta=1$. The signed distance from a point to the plane $BCD$ is an affine function of the point: it is $0$ at $B$, $C$, $D$ and $h_A$ at $A$, where $h_A$ is the height from $A$. So the distance from $P$ to the face $BCD$ is $\alpha h_A$, and similarly for the other faces.

:::theorem heights | Face distances as weights | ; face-distance weights
Let $P=\alpha A+\beta B+\gamma C+\delta D$ with weights adding to $1$, and let $S_A$, $h_A$ be the area of the face opposite $A$ and the height onto it, and similarly for $B$, $C$, $D$. Then the signed distance from $P$ to the face opposite $A$ is $\alpha h_A=\dfrac{3V\alpha}{S_A}$, and similarly for the other faces. For $P$ inside, with distances $d_A$, $d_B$, $d_C$, $d_D$ to the faces,
$$S_Ad_A+S_Bd_B+S_Cd_C+S_Dd_D=3V.$$
:::

The last line follows by adding $\alpha=\dfrac{S_Ad_A}{3V}$ and its partners. It is also the statement that the four pyramids with apex $P$ on the faces fill the tetrahedron. The point with all four distances equal to $r$ is the __incenter__: $r=\dfrac{3V}{S}$ with $S$ the total area, as in Section G2.14.5, and its weights are proportional to the face areas,
$$I=\frac{S_AA+S_BB+S_CC+S_DD}{S}.$$

{{item:c-weights}}

### Opposite edges and the box

Through each edge of a tetrahedron draw the plane parallel to the opposite edge. Opposite edges give parallel planes, and the three pairs bound a parallelepiped. Each face of it contains one edge of the tetrahedron as a diagonal, and the opposite face contains the opposite edge, so the two diagonals of each face are translates of a pair of opposite edges.

A parallelogram is a rectangle exactly when its diagonals are equal. So when the opposite edges are equal in pairs, all faces of the parallelepiped are rectangles, and it is a box. Put its center at the origin, with edges $2u$, $2v$, $2w$ along the axes. The tetrahedron uses the four corners with an even number of minus signs:
$$\begin{aligned}&(u,v,w),\quad(u,-v,-w),\\&(-u,v,-w),\quad(-u,-v,w).\end{aligned}$$
Its edges are the face diagonals, with $a^2=4(v^2+w^2)$, $b^2=4(u^2+w^2)$, $c^2=4(u^2+v^2)$ for the three pairs. Solving,
$$\begin{aligned}4u^2&=\tfrac12\left(b^2+c^2-a^2\right),\\4v^2&=\tfrac12\left(a^2+c^2-b^2\right),\\4w^2&=\tfrac12\left(a^2+b^2-c^2\right).\end{aligned}$$

:::theorem box | Equal opposite edges | ; box model
Four points whose opposite distances are equal in pairs, $a$, $b$, $c$, form a tetrahedron exactly when the triangle with sides $a$, $b$, $c$ is acute. They are then the vertices of a box with squared edges $\tfrac12(b^2+c^2-a^2)$, $\tfrac12(a^2+c^2-b^2)$, $\tfrac12(a^2+b^2-c^2)$; every face of the tetrahedron is congruent to the triangle $a$, $b$, $c$; and
$$V=\tfrac13\cdot(\text{volume of the box}).$$
The center of the box is both the incenter and the circumcenter.
:::

__Proof.__ The three squares are positive exactly when the triangle is acute. If one is $0$, the box is flat and the four points are the vertices of a rectangle. If one is negative there is no box, and there are no such points, because any four such points determine the parallelepiped above. The volume is the box minus four corner pyramids, each $\tfrac16$ of the box: $1-\tfrac46=\tfrac13$. The half-turns about the three axes, $(x,y,z)\mapsto(x,-y,-z)$ and its partners, permute the four vertices, so they map the tetrahedron to itself and permute its faces. Each fixes the origin, and any face can be carried to any other, so the origin is at the same distance from all four faces, and it is inside, being the average of the vertices. It is also at the same distance $\sqrt{u^2+v^2+w^2}$ from all four vertices. $\square$

{{item:e-aime24}}

{{item:c-acute}}

### The circumcenter by subtraction

A point $X$ is equidistant from $A$ and $B$ exactly when $|X-A|^2=|X-B|^2$, and subtracting removes $|X|^2$:
$$2X\cdot(B-A)=|B|^2-|A|^2.$$
This is the plane perpendicular to $AB$ through its midpoint. Three such equations, for $AB$, $AC$, $AD$, give the circumcenter of a tetrahedron, a single point when the edges at $A$ are not coplanar. Nothing says it is inside: like the circumcenter of an obtuse triangle, it can be outside, and the weights of {{ref:heights}} decide.

{{item:e-circ}}

{{fig:circ}}

### Practice

{{item:p-amc08}}

{{item:p-amc19}}

{{item:p-bmt20}}

{{item:p-amc24a}}`
    },
    "G3.11.4": {
      body: String.raw`The volume of a tetrahedron is a third of a base times a height. When two faces share an edge, the height of one vertex above the other face is set by the angle between the faces.

### Two faces and their dihedral angle

Let the faces $ABC$ and $ABD$ share the edge $AB$ of length $a$, with areas $S_1$ and $S_2$, and let $\theta$ be the dihedral angle between them along $AB$. The distance from $D$ to the line $AB$ is $\dfrac{2S_2}a$, and a point at distance $s$ from the common line, in one face, is at height $s\sin\theta$ above the other face (G2.14.3). So $D$ is at height $\dfrac{2S_2\sin\theta}a$ above the plane $ABC$.

:::theorem dihedral | Two faces and the dihedral angle | two-face volume formula
If faces of areas $S_1$ and $S_2$ meet along an edge of length $a$ at the dihedral angle $\theta$, the tetrahedron has volume
$$V=\frac{2S_1S_2\sin\theta}{3a}.$$
:::

The angle $\theta$ and its supplement give the same volume. To find $\theta$ itself, drop perpendiculars to $AB$ inside the two faces: the components of $\mathbf v=\overrightarrow{AC}$ and $\mathbf w=\overrightarrow{AD}$ perpendicular to $\mathbf u=\overrightarrow{AB}$,
$$\mathbf v_\perp=\mathbf v-\frac{\mathbf u\cdot\mathbf v}{|\mathbf u|^2}\mathbf u,\qquad\mathbf w_\perp=\mathbf w-\frac{\mathbf u\cdot\mathbf w}{|\mathbf u|^2}\mathbf u.$$
Both are perpendicular to the edge, and the angle between them is $\theta$. Their dot product,
$$\mathbf v_\perp\cdot\mathbf w_\perp=\mathbf v\cdot\mathbf w-\frac{(\mathbf u\cdot\mathbf v)(\mathbf u\cdot\mathbf w)}{|\mathbf u|^2},$$
uses only entries of the Gram matrix, and its sign says whether $\theta$ is acute or obtuse.

{{item:e-amc08b}}

{{fig:amc08b}}

{{item:e-dihed}}

{{fig:dihed}}

{{item:c-supp}}

Which data are the same solid? If $S_1$, $S_2$, $a$ and $\theta$ are given, and also where the perpendiculars from $C$ and $D$ meet the line $AB$, the solid is fixed up to reflection: $D$ can be on either side of the plane of $ABC$, at the angle $\theta$ measured one way or the other. Replacing $\theta$ by $180^\circ-\theta$ is different: the volume stays, but $CD$ changes, as in {{ref:e-dihed}}, so the solid is not congruent to the first.

### Projecting the faces

Give each face its __area vector__: perpendicular to the face, pointing out of the solid, with length the face's area. With $\mathbf u$, $\mathbf v$, $\mathbf w$ the edges at $A$, the three faces at $A$ have area vectors $\tfrac12\,\mathbf u\times\mathbf v$, $\tfrac12\,\mathbf v\times\mathbf w$, $\tfrac12\,\mathbf w\times\mathbf u$, up to one common sign, and the face $BCD$ has
$$\tfrac12(\mathbf v-\mathbf u)\times(\mathbf w-\mathbf u)=\tfrac12\left(\mathbf u\times\mathbf v+\mathbf v\times\mathbf w+\mathbf w\times\mathbf u\right)$$
with the opposite sign. So the four area vectors add to $\mathbf 0$. Take the dot product with the unit normal of the face $BCD$. An area vector's component along a direction is the area of the face's projection onto the plane perpendicular to that direction, with a sign.

:::theorem project | Projecting the faces | face-projection identity
Let a tetrahedron have face areas $S_0,S_1,S_2,S_3$, and let $\theta_i$ be the dihedral angle between face $0$ and face $i$. Then
$$S_0=S_1\cos\theta_1+S_2\cos\theta_2+S_3\cos\theta_3.$$
:::

The outward normal of face $i$ makes the angle $180^\circ-\theta_i$ with the outward normal of face $0$, so the dot product of the vector identity with that unit normal gives $S_0-\sum S_i\cos\theta_i=0$. Geometrically, the projections of the three other faces onto the plane of face $0$ cover it. If the foot of the opposite vertex is outside face $0$, one projection lies partly outside, its dihedral angle is obtuse, and its negative cosine subtracts the excess. Suppose the three edges at one vertex are perpendicular to each other, and call the face opposite that vertex face $0$. The projection of face $0$ onto the plane of face $i$ is then exactly face $i$, so $S_i=S_0\cos\theta_i$. Putting $\cos\theta_i=\tfrac{S_i}{S_0}$ into the identity turns it into $S_0^2=S_1^2+S_2^2+S_3^2$.

{{item:c-proj}}

### Practice

{{item:p-hmmt18}}

{{item:p-aime13}}

{{item:p-hmmt15}}`
    },
    "G3.11.5": {
      body: String.raw`A volume can be found without any formula for the solid, by comparing it, level by level, with a solid whose volume is known.

### Cavalieri's principle

:::theorem cav | Comparing sections | Cavalieri's principle
Let two solids lie between the same two parallel planes. If every plane parallel to these cuts the two solids in sections of equal area, the solids have equal volumes.
:::

Cut both solids into thin slabs by planes parallel to the given ones. In a thin slab each solid is close to a prism on its section, and matched sections have equal areas, so matched slabs have nearly equal volumes. The difference shrinks as the slabs get thinner, and so the totals are equal. For the solids of this chapter, bounded by planes, spheres and cylinders, this is the definition of volume at work, and we use the principle freely. It needs equal areas at every level. Equal areas at a few chosen levels are not enough. A cylinder of radius $1$ and height $2$ has volume $2\pi$. A solid of revolution made of four frustums, with radius $1$ at heights $0$, $1$, $2$ and radius $2$ at heights $\tfrac12$ and $\tfrac32$, has the same sections at the three levels $0$, $1$, $2$ but volume $4\cdot\tfrac\pi3\cdot\tfrac12(1+2+4)=\tfrac{14\pi}3$.

{{item:e-bead}}

### Section-area laws

Slide a plane across a polyhedron. While the plane passes no vertex, each vertex of the section moves along a fixed edge of the polyhedron at a constant rate, so its coordinates are linear in the position of the plane. The shoelace formula then makes the area of the section a quadratic function of the position, one quadratic between each pair of consecutive vertex levels. To find the law, find the section at one level of each piece, and split wherever the section changes shape. A section can often be found by subtraction: cut the whole plane by the constraints one at a time, and remove the caps that the later constraints cut off.

{{item:e-cube}}

The level $t$ in {{ref:e-cube}} is not a distance. The plane $x+y+z=t$ is at distance $\tfrac t{\sqrt3}$ from the origin, since $(1,1,1)$ has length $\sqrt3$. Before a section law is compared with another solid's, or multiplied by thicknesses, the parameter must be converted to the perpendicular height.

{{item:c-cav}}

### Practice

{{item:p-pumac13b}}

{{item:p-chmmc16}}

{{item:p-aime98}}

{{item:p-wedge}}`
    },
    "G3.11.6": {
      body: String.raw`In Section 5 the area of a section was a quadratic function of its level on each piece. When it is a single quadratic, three sections determine the volume.

### The prismatoid formula

A __prismatoid__ is a convex polyhedron whose vertices all lie in two parallel planes. The faces in those planes are its two ends; an end may be a polygon, a segment or a single point.

:::theorem prismatoid | Three sections give the volume | the prismatoid formula
Let a prismatoid have ends of areas $A_0$ and $A_1$ in planes a distance $h$ apart, and let $A_m$ be the area of its section halfway between them. Then
$$V=\frac h6\bigl(A_0+4A_m+A_1\bigr).$$
:::

__Proof.__ Choose a vertex $P$. Triangulate every face that does not contain $P$, using only the vertices of that face, and join each triangle to $P$. The tetrahedra fill the polyhedron without overlapping, so at every level their sections fill its section, and the volume and each of $A_0$, $A_m$, $A_1$ are the sums of the tetrahedra's. It is enough to prove the formula for one tetrahedron whose vertices lie in the two planes. None has all four vertices in one plane, since a face with $P$ in its plane would contain $P$, so there are two cases.

__One vertex and three.__ The tetrahedron is a pyramid with base area $B$ in one plane and apex in the other. Its sections are similar to the base, and halfway up the scale is $\tfrac12$. The formula gives $\tfrac h6\bigl(B+4\cdot\tfrac B4+0\bigr)=\tfrac{Bh}3$, the volume of the pyramid.

__Two and two.__ Let $Q$, $R$ be in the lower plane and $S$, $T$ in the upper. At the fraction $t$ of the way up, the section meets the four edges $QS$, $QT$, $RS$, $RT$ at $Q+t(S-Q)$ and its partners. Two sides of this quadrilateral are
$$\begin{aligned}&\bigl(Q+t(T-Q)\bigr)-\bigl(Q+t(S-Q)\bigr)\\&\qquad=t\,(T-S),\end{aligned}$$
and $\bigl(R+t(S-R)\bigr)-\bigl(Q+t(S-Q)\bigr)=(1-t)(R-Q)$, and the opposite sides are the same vectors. So the section is a parallelogram with sides $(1-t)\,QR$ and $t\,ST$, and with $\varphi$ the angle between the lines $QR$ and $ST$, its area is $t(1-t)\,QR\cdot ST\sin\varphi$. The ends have area $0$ and $A_m=\tfrac14QR\cdot ST\sin\varphi$, so the formula gives $\tfrac h6\,QR\cdot ST\sin\varphi$. That is the volume: in the triple product $\tfrac16\bigl|(R-Q)\cdot\bigl((S-Q)\times(T-S)\bigr)\bigr|$ the vectors $R-Q$ and $T-S$ are horizontal, so only the vertical part, of length $h$, of $S-Q$ contributes.

Summing over the tetrahedra proves the theorem. $\square$

### The middle section

Every point of a prismatoid is an average of points of its ends, weighted by its level: the points at the fraction $t$ of the way up are exactly the points $(1-t)X+tY$ with $X$ in the lower end and $Y$ in the upper. So the middle section is the set of midpoints of $X$ and $Y$, the end figures averaged. When the ends are parallel copies, the middle section is the copy halfway between them. When the upper end is turned, it is a new figure: averaging a polygon with another one adds their edges, so the edges of the middle section are the edges of both ends, halved, in order of direction.

For a frustum whose upper end is the lower one scaled by $k$, the middle section is scaled by $\tfrac{1+k}2$, so
$$\begin{aligned}V&=\frac h6A_0\bigl(1+(1+k)^2+k^2\bigr)\\&=\frac h3\bigl(A_0+\sqrt{A_0A_1}+A_1\bigr),\end{aligned}$$
the frustum formula (G2.14.5).

The formula needs every vertex in one of the two planes. A regular octahedron of edge $1$ standing on a vertex has its vertices at three levels; the ends are points and the middle section is a unit square, so the formula would give $\tfrac{\sqrt2}6\cdot4=\tfrac{2\sqrt2}3$, twice the true $\tfrac{\sqrt2}3$. Split at each intermediate vertex level and apply the formula to each piece: the two square pyramids of height $\tfrac{\sqrt2}2$ give $2\cdot\tfrac{\sqrt2}{12}\bigl(1+4\cdot\tfrac14\bigr)=\tfrac{\sqrt2}3$.

{{item:e-aime83}}

{{item:c-mid}}

{{item:e-smt24}}

{{item:c-twist}}

### Practice

{{item:p-amc25}}

{{item:p-twist}}

{{item:p-smt18}}`
    },
    "G3.11.7": {
      body: String.raw`Section G3.10.5 bounded a disk inside a polygon by its distances to the sides, and Section G3.10.4 certified the smallest enclosing disk. The same ideas work in space, with planes in place of lines.

### Containment and separation

A convex polyhedron is the set of points on the inner side of each of its face planes. So a ball of radius $r$ with center $X$ lies inside it exactly when $X$ is at distance at least $r$ inside every face plane, and two balls of radius $r$ do not overlap exactly when their centers are at least $2r$ apart. A packing problem is a set of such inequalities on the centers, and a bound comes from the inequalities alone, with no assumption about where the balls sit.

:::lemma reduce | The region of centers | ; inner tetrahedron
Let a tetrahedron have incenter $I$ and inradius $\rho$, and let $0<r<\rho$. The centers of the balls of radius $r$ inside it are exactly the points of the tetrahedron obtained by dilating it about $I$ with ratio $\dfrac{\rho-r}\rho$.
:::

__Proof.__ Each face plane is at distance $\rho$ from $I$. The dilation carries it to the parallel plane at distance $\rho-r$ from $I$ on the same side, which is the face plane moved inward by $r$. The admissible centers are the points inside all four moved planes, and those planes bound the dilated tetrahedron. $\square$

The lemma uses no symmetry: it holds for every tetrahedron, regular or not.

The largest distance between two points of a tetrahedron is its longest edge. For a fixed point $X$, the distance to $X$ is largest over the tetrahedron at a vertex, because a point of a segment is no farther from $X$ than both ends; applying this to each of the two points in turn moves both to vertices. So two balls of radius $r$ fit only if $2r$ is at most the longest edge of the reduced tetrahedron.

{{item:e-pumac15}}

{{item:c-reduce}}

### Enclosing a box

A sphere that contains a box contains two opposite corners, so its diameter is at least the space diagonal. The sphere about the center of the box with the diagonal as a diameter contains all eight corners, which are at equal distances from the center, and so the whole box. The smallest sphere containing a box with edges $a$, $b$, $c$ has radius
$$\begin{aligned}&\tfrac12\sqrt{a^2+b^2+c^2}\\&\quad=\tfrac12\sqrt{(a+b+c)^2-2(ab+bc+ca)}.\end{aligned}$$
When the boxes vary with $ab+bc+ca$ and $abc$ fixed, the question becomes the largest value of $a+b+c$, and Section G3.10.8 found it at a repeated root. A sphere that must contain every box of a family needs the largest of these radii, and the extreme box is then a witness that no smaller sphere works.

### Practice

{{item:p-amc14}}

{{item:p-ahsme80}}

{{item:p-box}}`
    },
    "G3.11.8": {
      body: String.raw`Section 1 rebuilt a solid from six distances, and every dot product was forced. Some data fix the lengths of dot products but not their signs. The solid must then be rebuilt once for each choice of signs that survives.

### Rhombus faces

A parallelepiped has three edge vectors $\mathbf u$, $\mathbf v$, $\mathbf w$ at a vertex, and its faces are the parallelograms on two of them. The face on $\mathbf u$ and $\mathbf v$ has diagonals $\mathbf u+\mathbf v$ and $\mathbf u-\mathbf v$, with
$$|\mathbf u\pm\mathbf v|^2=|\mathbf u|^2+|\mathbf v|^2\pm2\,\mathbf u\cdot\mathbf v.$$
If every face is a rhombus with diagonals $p<q$, all edges have the same squared length $a$, and each dot product is $\pm c$, where
$$a=\frac{p^2+q^2}4,\qquad c=\frac{q^2-p^2}4.$$
The face does not say which diagonal is $\mathbf u+\mathbf v$, so the sign of each dot product is free.

### Sign classes

There are eight patterns of signs for $\mathbf u\cdot\mathbf v$, $\mathbf u\cdot\mathbf w$, $\mathbf v\cdot\mathbf w$. Replacing $\mathbf u$ by $-\mathbf u$ describes the same solid from the neighboring vertex along $\mathbf u$, and it changes the signs of the two dot products that involve $\mathbf u$. The product of the three signs is unchanged, and any two patterns with the same product are related by such replacements. So there are two classes: the product $+1$, represented by $(+,+,+)$, and the product $-1$, represented by $(-,-,-)$.

:::theorem rhombic | Two classes of rhombic parallelepipeds | ; rhombic parallelepipeds
Let the edges $\mathbf u$, $\mathbf v$, $\mathbf w$ have squared length $a$ and pairwise dot products $\pm c$, with $0<c<a$. If the product of the three signs is $+1$, the Gram determinant is $(a-c)^2(a+2c)>0$. If it is $-1$, the Gram determinant is $(a+c)^2(a-2c)$: there is a solid when $a>2c$, a flat figure when $a=2c$, and nothing when $a<2c$.
:::

__Proof.__ Symmetry saves the expansion. For the class $(+,+,+)$ the Gram matrix is $a$ on the diagonal and $c$ elsewhere. It sends $(1,1,1)$ to $(a+2c)(1,1,1)$, and it sends each vector whose coordinates add to $0$, such as $(1,-1,0)$ and $(1,0,-1)$, to $(a-c)$ times itself. These three directions are independent, so in the basis they form the matrix is diagonal, and since $\det\left(PDP^{-1}\right)=\det D$ the determinant is the product $(a+2c)(a-c)^2$ of the three factors. For $(-,-,-)$ replace $c$ by $-c$. $\square$

In terms of the diagonals, $a-c=\tfrac{p^2}2$, $a+c=\tfrac{q^2}2$, $a+2c=\tfrac{3q^2-p^2}4$ and $a-2c=\tfrac{3p^2-q^2}4$, so
$$V_+=\frac{p^2}2\sqrt{\frac{3q^2-p^2}4},\qquad V_-=\frac{q^2}2\sqrt{\frac{3p^2-q^2}4},$$
and the second solid exists exactly when $q^2<3p^2$, that is, when the rhombus has angles between $60^\circ$ and $120^\circ$.

{{item:e-aime23}}

{{item:c-sign}}

### Practice

{{item:p-rhomb}}

{{item:p-ambig}}

{{item:p-howmany}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

- Six distances give every dot product of the edges at a vertex, and so the Gram matrix; a solid with the distances is rebuilt one coordinate at a time, unique up to reflection ({{ref:polar}}).
- The Gram determinant is the squared volume of the parallelepiped, $V^2=\tfrac{\det G}{36}$ for the tetrahedron, and its sign decides between a solid, a flat figure and no figure; the face inequalities alone do not ({{ref:gram}}, {{ref:exists}}).
- A point's distances to the faces are its weights times the heights, the incenter has weights proportional to the face areas, and a tetrahedron with equal opposite edges sits in a box exactly when its face is acute ({{ref:heights}}, {{ref:box}}).
- Two faces and the dihedral angle between them give the volume $\tfrac{2S_1S_2\sin\theta}{3a}$, and the four area vectors add to zero ({{ref:dihedral}}, {{ref:project}}).
- Solids with equal sections at every level have equal volumes, and a section's area is quadratic between vertex levels ({{ref:cav}}).
- A prismatoid has $V=\tfrac h6(A_0+4A_m+A_1)$, with the middle section the average of the ends ({{ref:prismatoid}}).
- The centers of balls of radius $r$ in a tetrahedron fill a dilated copy, and a box's smallest enclosing sphere has its diagonal as a diameter ({{ref:reduce}}).
- When the data fix only the sizes of dot products, the sign classes are counted by the product of the signs, and each is tested by its determinant ({{ref:rhombic}}).

### Signals to look for

- Six edges and no coordinates: write the Gram matrix, or the dot products that the question needs.
- Edges that pass every face test: check the determinant before computing anything else.
- Equal lateral edges: the apex is above the circumcenter of the base.
- Opposite edges equal in pairs: put the tetrahedron in a box.
- Two faces meeting along a known edge: use their dihedral angle, or project.
- Three mutually perpendicular edges at a corner: the box, and the sum of squared face areas.
- A volume with no formula: compare sections with a known solid, or find a symmetry that swaps two pieces.
- All vertices on two parallel planes: average the ends to get the middle section.
- Balls inside a polyhedron: move the faces inward and bound the distances between centers.
- Data that fix a dot product only up to sign: count the sign classes, then test each one.

### Where this goes next

Chapter G3.12 mixes the problems of the whole volume, solids among them, with no indication of the intended method. The Gram determinant, the box and the prismatoid formula are tools to reach for there without a signal from the section heading.

### Reference cards

- [[gram-determinant-volume]] The squared volume as a Gram determinant.
- [[cayley-menger]] The same determinant written with squared distances.
- [[isosceles-tetrahedron]] Tetrahedra with equal opposite edges.
- [[insphere-radius]] The inradius from volume and surface area.
- [[dihedral-angle]] Angles between faces.
- [[projected-area-cosine]] The area of a face projected onto another plane.
- [[cavalieris-principle]] Equal sections give equal volumes.`
  },
  items: {
    "c-open": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`For which $x$ is there a tetrahedron with $AB=AC=AD=BC=BD=1$ and $CD=x$?`,
      choices: [String.raw`$0<x<2$, the range allowed by the faces`, String.raw`$0<x<\sqrt3$`, String.raw`$x=\sqrt3$ only`, String.raw`$0<x<\sqrt2$`],
      solution: String.raw`Both $C$ and $D$ are at distance $1$ from $A$ and from $B$, so both lie on the circle of points with that property: the circle of radius $\tfrac{\sqrt3}2$ about the midpoint $M$ of $AB$, in the plane perpendicular to $AB$ ({{ref:fig:c-open}}). So $CD$ is a chord of that circle and $CD\le\sqrt3$, with equality only when $C$, $M$, $D$ are collinear and the four points are in one plane. As the angle $CMD$ grows from $0^\circ$ to $180^\circ$, $CD$ takes every value from $0$ to $\sqrt3$, and below $180^\circ$ the points form a solid. So the answer is $0<x<\sqrt3$. Section 2 gives the same range from the Gram determinant $\tfrac14x^2\left(3-x^2\right)$, which is positive exactly then.

{{fig:c-open}}`
    },
    "c-polar": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`In a tetrahedron, $AB=7$, $AC=8$ and $BC=9$. What is $\overrightarrow{AB}\cdot\overrightarrow{AC}$?`,
      choices: [String.raw`$8$`, String.raw`$-16$`, String.raw`$16$`, String.raw`$32$`],
      solution: String.raw`By {{ref:polar}}, $\overrightarrow{AB}\cdot\overrightarrow{AC}=\tfrac12\left(49+64-81\right)=16$ ({{ref:fig:c-polar}}). The value $32$ forgets the factor $\tfrac12$, and $-16$ subtracts in the wrong order. The other edges of the tetrahedron play no part: the dot product depends only on the triangle $ABC$.

{{fig:c-polar}}`
    },
    "e-recon": {
      kind: "example",
      problem: String.raw`A tetrahedron has $AB=4$, $AC=3$, $AD=3$, $BC=5$, $BD=\sqrt{17}$ and $CD=\sqrt6$. Find coordinates for its vertices, and its volume.`,
      title: String.raw`Rebuilding a tetrahedron from six distances`,
      solution: String.raw`__Dot products.__ With $\mathbf u=\overrightarrow{AB}$, $\mathbf v=\overrightarrow{AC}$, $\mathbf w=\overrightarrow{AD}$, {{ref:polar}} gives
$$\begin{aligned}\mathbf u\cdot\mathbf v&=\tfrac12(16+9-25)=0,\\\mathbf u\cdot\mathbf w&=\tfrac12(16+9-17)=4,\\\mathbf v\cdot\mathbf w&=\tfrac12(9+9-6)=6.\end{aligned}$$

__Coordinates.__ Put $A$ at the origin and $B=(4,0,0)$. Then $C=(c_1,c_2,0)$ with $c_1=\tfrac04=0$ and $c_2=3$, so $C=(0,3,0)$. For $D=(d_1,d_2,d_3)$: $d_1=\tfrac44=1$, then $3d_2=\mathbf v\cdot\mathbf w=6$ gives $d_2=2$, and $d_3^2=9-1-4=4$, so $D=(1,2,\pm2)$ ({{ref:fig:recon}}).

__Volume.__ The columns $(4,0,0)$, $(0,3,0)$, $(1,2,2)$ form an upper triangular matrix with determinant $4\cdot3\cdot2=24$, so the volume is $\tfrac{24}6=\boxed{4}$.

__Check.__ $BD^2=9+4+4=17$ and $CD^2=1+1+4=6$, as given.

{{fig:recon}}`
    },
    "c-flip": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`In {{ref:e-recon}} the two signs give $D=(1,2,2)$ and $D'=(1,2,-2)$. How are the tetrahedra $ABCD$ and $ABCD'$ related?`,
      choices: [String.raw`They are the same tetrahedron.`, String.raw`They are mirror images in the plane $ABC$, with the same distances and the same volume.`, String.raw`They have different volumes.`, String.raw`One of them is flat.`],
      solution: String.raw`$A$, $B$, $C$ lie in the plane $z=0$, and the reflection $(x,y,z)\mapsto(x,y,-z)$ fixes them and swaps $D$ and $D'$ ({{ref:fig:c-flip}}). A reflection keeps all distances, so the six edges and the volume $4$ agree. The two tetrahedra are congruent only by a reflection, not by a rotation, and neither is flat since $d_3\neq0$.

{{fig:c-flip}}`
    },
    "e-amc15": {
      kind: "example",
      slug: "2015-amc-10a-21",
      title: String.raw`Two right triangles on a common hypotenuse`,
      solution: String.raw`Triangles $ABC$ and $ABD$ both have sides $3$, $4$, $5$, so both are right triangles with hypotenuse $AB$. With $\mathbf u=\overrightarrow{AB}$, $\mathbf v=\overrightarrow{AC}$, $\mathbf w=\overrightarrow{AD}$, {{ref:polar}} gives
$$\begin{aligned}\mathbf u\cdot\mathbf v&=\tfrac12(25+9-16)=9,\\\mathbf u\cdot\mathbf w&=9,\\\mathbf v\cdot\mathbf w&=\tfrac12\left(9+9-\tfrac{288}{25}\right)=\tfrac{81}{25}.\end{aligned}$$
The projections of $C$ and $D$ on the line $AB$ are both $H=A+\tfrac9{25}\mathbf u$, with $AH=\tfrac95$ ({{ref:fig:amc15}}). The altitudes are $\overrightarrow{HC}=\mathbf v-\tfrac9{25}\mathbf u$ and $\overrightarrow{HD}=\mathbf w-\tfrac9{25}\mathbf u$, of length $\tfrac{12}5$, and
$$\begin{aligned}\overrightarrow{HC}\cdot\overrightarrow{HD}&=\tfrac{81}{25}-2\cdot\tfrac9{25}\cdot9+\tfrac{81}{625}\cdot25\\&=0.\end{aligned}$$
So $HD$ is perpendicular to $AB$ and to $HC$, hence to the plane $ABC$, and $D$ is at height $\tfrac{12}5$ above it. The volume is $\tfrac13\cdot6\cdot\tfrac{12}5=\tfrac{24}5$, choice $\boxed{\text{(C)}}$.

{{fig:amc15}}`
    },
    "e-aime89": {
      kind: "example",
      slug: "1989-aime-12",
      title: String.raw`The distance between midpoints of opposite edges`,
      solution: String.raw`Put $A$ at the origin. The midpoints are $\tfrac12\mathbf u$ and $\tfrac12(\mathbf v+\mathbf w)$, so ({{ref:fig:aime89}})
$$\begin{aligned}4d^2&=|\mathbf v+\mathbf w-\mathbf u|^2\\&=|\mathbf u|^2+|\mathbf v|^2+|\mathbf w|^2\\&\quad+2\,\mathbf v\cdot\mathbf w-2\,\mathbf u\cdot\mathbf v-2\,\mathbf u\cdot\mathbf w.\end{aligned}$$
By {{ref:polar}}, $2\,\mathbf v\cdot\mathbf w=AC^2+AD^2-CD^2$, $2\,\mathbf u\cdot\mathbf v=AB^2+AC^2-BC^2$ and $2\,\mathbf u\cdot\mathbf w=AB^2+AD^2-BD^2$. Substituting, everything but six terms cancels:
$$\begin{aligned}4d^2&=AC^2+AD^2+BC^2+BD^2\\&\quad-AB^2-CD^2\\&=49+324+1296+729\\&\quad-1681-169=548.\end{aligned}$$
So $d^2=\boxed{137}$.

The formula needs no coordinates and does not check that the tetrahedron exists. It does: the Gram determinant of Section 2 is positive for these edges.

{{fig:aime89}}`
    },
    "p-amc24b": {
      kind: "practice",
      slug: "2024-amc-12b-23",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`Let $O$ be the center of the octagon, so $\overrightarrow{OV}$ is perpendicular to the base and has length $h$. Then
$$\begin{aligned}\overrightarrow{VA}\cdot\overrightarrow{VD}&=\bigl(\overrightarrow{OA}-\overrightarrow{OV}\bigr)\cdot\bigl(\overrightarrow{OD}-\overrightarrow{OV}\bigr)\\&=\overrightarrow{OA}\cdot\overrightarrow{OD}+h^2,\end{aligned}$$
because $\overrightarrow{OV}$ is perpendicular to $\overrightarrow{OA}$ and $\overrightarrow{OD}$ ({{ref:fig:amc24b}}). From $A$ to $D$ is three steps of $45^\circ$, so $\angle AOD=135^\circ$, and with circumradius $R$ the right angle at $V$ gives
$$h^2=-R^2\cos135^\circ=\frac{R^2}{\sqrt2}.$$
A side of the octagon is a chord for a $45^\circ$ angle: by the law of cosines $1=2R^2\left(1-\tfrac{\sqrt2}2\right)$, so $R^2=\tfrac1{2-\sqrt2}=\tfrac{2+\sqrt2}2$. Then $h^2=\tfrac{2+\sqrt2}{2\sqrt2}=\tfrac{1+\sqrt2}2$, choice $\boxed{\text{(B)}}$.

{{fig:amc24b}}`
    },
    "p-aime21": {
      kind: "practice",
      slug: "2021-aime-i-6",
      answer: "192",
      solution: String.raw`Let the cube have edge $s$, with $A$ at the origin, $B=(s,0,0)$, $C=(0,s,0)$, $D=(0,0,s)$ and $G=(s,s,s)$, and let $P=(x,y,z)$ ({{ref:fig:aime21}}). Then
$$\begin{aligned}&BP^2+CP^2+DP^2\\&\quad=3|P|^2-2s(x+y+z)+3s^2,\\&GP^2=|P|^2-2s(x+y+z)+3s^2,\end{aligned}$$
so $BP^2+CP^2+DP^2-GP^2=2|P|^2=2AP^2$, whatever $s$ is. With $BP^2=36000$, $CP^2=18000$, $DP^2=28800$ and $GP^2=9072$,
$$AP^2=\tfrac12(73728)=36864=192^2,$$
and $AP=\boxed{192}$. (The four equations do have a solution: the edge and the point can be found, but the question does not need them.)

{{fig:aime21}}`
    },
    "p-smt25": {
      kind: "practice",
      slug: "2025-smt-geometry-8",
      answer: "sqrt(133)",
      hints: [String.raw`What do the equal diagonals of a rectangle, and the sums $PA^2+PC^2$ and $PB^2+PD^2$, say about the numerators of the two cosines?`],
      solution: String.raw`__The sums of squares.__ Put the origin at the center of the rectangle, so $A=-C$, $B=-D$ and all four vertices have the same length $\rho$. For any point $P$, $PA^2+PC^2=2|P|^2+2\rho^2=PB^2+PD^2$ (the British flag theorem, valid off the plane too). So $PA^2+PC^2=16+81=97$.

__The cosines.__ By the law of cosines,
$$\begin{aligned}\cos\angle APC&=\frac{97-AC^2}{2\,PA\cdot PC},\\\cos\angle BPD&=\frac{97-BD^2}{2\cdot4\cdot9}.\end{aligned}$$
The diagonals are equal, so the numerators are equal, and nonzero since the ratio is defined. The ratio $2$ gives $\dfrac{36}{PA\cdot PC}=2$, so $PA\cdot PC=18$ ({{ref:fig:smt25}}). Then
$$(PA+PC)^2=97+2\cdot18=133,$$
and $AP+CP=\boxed{\sqrt{133}}$.

__Existence.__ $PA$ and $PC$ are the roots $\tfrac12\left(\sqrt{133}\pm\sqrt{61}\right)$ of $t^2-\sqrt{133}\,t+18=0$, and an apex with these distances exists over many rectangles: for each choice of the sides, the four distances fix $P$ by the method of {{ref:e-recon}}, with a positive height.

{{fig:smt25}}`
    },
    "p-pumac13": {
      kind: "practice",
      slug: "2013-pumac-division-a-geometry-8",
      answer: "15",
      solution: String.raw`Put the common point $P$ at the origin with the chords of lengths $5$, $6$, $7$ along the $x$-, $y$- and $z$-axes, and let the center be $O=(a,b,c)$. The chord along the $x$-axis is at distance $\sqrt{b^2+c^2}$ from $O$ and has half-length $\tfrac52$, so $R^2=b^2+c^2+\tfrac{25}4$, and similarly
$$R^2=a^2+c^2+9,\qquad R^2=a^2+b^2+\tfrac{49}4.$$
Adding the last two and subtracting the first,
$$R^2-15=2a^2,$$
so $R^2=15+2a^2\ge15$ ({{ref:fig:pumac13}}). Equality needs $a=0$, and then $b^2=\tfrac{11}4$ and $c^2=6$. Each chord must contain $P$: the chords run over $x\in\left[-\tfrac52,\tfrac52\right]$, $y\in[b-3,b+3]$ and $z\in\left[c-\tfrac72,c+\tfrac72\right]$, and $0$ is in each since $|b|=\tfrac{\sqrt{11}}2<3$ and $|c|=\sqrt6<\tfrac72$. So the least $R^2$ is $\boxed{15}$.

{{fig:pumac13}}`
    },
    "e-pilot": {
      kind: "example",
      problem: String.raw`Let $\mathbf u=(1,0,0)$, $\mathbf v=(1,2,0)$ and $\mathbf w=(0,0,3)$. Compute the Gram matrix of the three vectors, check that its determinant is the square of the triple product, and find the volume of the tetrahedron with these three edges at a vertex.`,
      title: String.raw`A Gram matrix computed both ways`,
      solution: String.raw`The dot products are $|\mathbf u|^2=1$, $|\mathbf v|^2=5$, $|\mathbf w|^2=9$, $\mathbf u\cdot\mathbf v=1$ and $\mathbf u\cdot\mathbf w=\mathbf v\cdot\mathbf w=0$, so
$$G=\begin{pmatrix}1&1&0\\1&5&0\\0&0&9\end{pmatrix},\qquad\det G=9(5-1)=36.$$
The matrix with columns $\mathbf u$, $\mathbf v$, $\mathbf w$ is upper triangular with diagonal $1$, $2$, $3$, so its determinant is $6$, and $6^2=36$ ({{ref:fig:pilot}}). The parallelepiped has volume $6$ and the tetrahedron $\tfrac66=\boxed{1}$. In the frame of Section 1, $b=1$, $c_2=2$ and $d_3=3$, and $\det G_2=1\cdot5-1=4=b^2c_2^2$.`
    },
    "e-regular": {
      kind: "example",
      problem: String.raw`Triangle $ABC$ is equilateral with side $2\sqrt3$, and $DA=DB=DC=r$. For $r=\tfrac{19}{10}$, $r=2$ and $r=\tfrac52$, decide whether the six distances describe a solid, a flat figure or nothing, and find the volume when there is a solid.`,
      title: String.raw`One family of data, three outcomes`,
      solution: String.raw`__Every face passes.__ The faces at $D$ have sides $r$, $r$, $2\sqrt3$, which pass the triangle inequality when $2r>2\sqrt3\approx3.46$, true for all three values.

__The determinant.__ With the edges at $A$, $|\mathbf u|^2=|\mathbf v|^2=12$, $|\mathbf w|^2=r^2$ and, by {{ref:polar}}, $\mathbf u\cdot\mathbf v=6$ and $\mathbf u\cdot\mathbf w=\mathbf v\cdot\mathbf w=\tfrac12\left(12+r^2-r^2\right)=6$. Expanding along the first row,
$$\begin{aligned}\det G&=12\left(12r^2-36\right)-6\left(6r^2-36\right)\\&\quad+6(36-72)=108\left(r^2-4\right),\end{aligned}$$
and $\det G_2=144-36=108$. So the height of $D$ is $d_3=\sqrt{r^2-4}$, by {{ref:gram}} ({{ref:fig:regular}}).

- $r=\tfrac{19}{10}$: $\det G<0$, so there are no such points, although every face passes.
- $r=2$: $\det G=0$, a flat figure. The circumradius of $ABC$ is $\tfrac{2\sqrt3}{\sqrt3}=2$, so $D$ is the center of the triangle.
- $r=\tfrac52$: the height is $\sqrt{\tfrac{25}4-4}=\tfrac32$ and the base has area $\tfrac{\sqrt3}4\cdot12=3\sqrt3$, so the volume is $\tfrac13\cdot3\sqrt3\cdot\tfrac32=\boxed{\tfrac{3\sqrt3}2}$.

__By symmetry.__ Equal edges $DA=DB=DC$ put the foot of $D$ at the circumcenter $O$ of $ABC$, so the height is $\sqrt{r^2-OA^2}=\sqrt{r^2-4}$ at once. Here symmetry is quicker, and the determinant only confirms it.`
    },
    "c-r2": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`Triangle $ABC$ has sides $6$, $8$ and $10$. For which $r$ is there a tetrahedron $ABCD$ with $DA=DB=DC=r$?`,
      choices: [String.raw`$r>3$`, String.raw`$r>4$`, String.raw`$r>5$`, String.raw`$r>10$`],
      solution: String.raw`$D$ is equidistant from the three vertices, so it lies directly above the circumcenter of $ABC$ ({{ref:fig:c-r2}}). The triangle is right with circumradius $5$, and $D$ has height $\sqrt{r^2-25}$, so a solid needs $r>5$. At $r=5$ the figure is flat, with $D$ at the midpoint of the hypotenuse. In this case the triangle inequality for the face on the side $10$ gives the same bound. For an acute base it would not: the circumradius is larger than half of every side, as in {{ref:e-regular}}.

{{fig:c-r2}}`
    },
    "c-line": {
      kind: "checkpoint",
      answer: "D",
      q: String.raw`Four points are proposed with $AB=BC=CD=DA=1$ and $AC=BD=2$. Which is true?`,
      choices: [String.raw`They are the points $0$, $1$, $2$, $3$ of a line.`, String.raw`They are the vertices of a square.`, String.raw`They are the vertices of a tetrahedron.`, String.raw`No four points have these distances, although every three of them do.`],
      solution: String.raw`Each triple has distances $1$, $1$, $2$, which three points of a line realize ({{ref:fig:c-line}}). But $AB+BC=2=AC$ puts $B$ at the midpoint of $AC$, and $AD+DC=2=AC$ puts $D$ there too. Then $B=D$, contradicting $BD=2$. So no four points work. A square of side $1$ has diagonals $\sqrt2$, and the points $0$, $1$, $2$, $3$ have one distance $3$. This is why the method for points on a line tests the remaining distances after placing the points.

{{fig:c-line}}`
    },
    "e-aime17": {
      kind: "example",
      slug: "2017-aime-i-4",
      title: String.raw`Equal lateral edges`,
      solution: String.raw`Equal lateral edges put the apex $D$ above the circumcenter $O$ of the base: the foot of $D$ is equidistant from the three vertices. The base has height $\sqrt{20^2-12^2}=16$ on the side $24$, so its area is $192$, and its circumradius is
$$OA=\frac{abc}{4K}=\frac{20\cdot20\cdot24}{4\cdot192}=\frac{25}2.$$
The height is $\sqrt{25^2-\left(\tfrac{25}2\right)^2}=\tfrac{25\sqrt3}2$ ({{ref:fig:aime17}}), and the volume is
$$\tfrac13\cdot192\cdot\tfrac{25\sqrt3}2=800\sqrt3,$$
so $m+n=\boxed{803}$.

The circumcenter is inside the base because the base is acute ($20^2+20^2>24^2$), but the computation does not need that: the height is the same wherever $O$ is. The ratio $\det G/\det G_2$ gives the same $h^2=\tfrac{1875}4$, and it is positive, so the solid exists.

{{fig:aime17}}`
    },
    "p-ahsme73": {
      kind: "practice",
      slug: "1973-ahsme-32",
      prompt: "Enter the letter of your choice.",
      answer: "A",
      solution: String.raw`The equal lateral edges put the apex above the center of the base. An equilateral triangle of side $6$ has circumradius $\tfrac6{\sqrt3}=2\sqrt3$, so the height is $\sqrt{15-12}=\sqrt3$ ({{ref:fig:ahsme73}}). The base has area $\tfrac{\sqrt3}4\cdot36=9\sqrt3$, and the volume is $\tfrac13\cdot9\sqrt3\cdot\sqrt3=9$, choice $\boxed{\text{(A)}}$.

{{fig:ahsme73}}`
    },
    "p-ahsme88": {
      kind: "practice",
      slug: "1988-ahsme-23",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`__The faces at $AB$.__ The faces $ABC$ and $ABD$ each contain $AB=41$, so the other two sides of each must add to more than $41$. Among $7$, $13$, $18$, $27$, $36$, the pairs with sum above $41$ are $36$ with any other, and $18+27$. Two disjoint such pairs must be $\{18,27\}$ and $\{36,x\}$ with $x\in\{7,13\}$, so $CD$ is $13$ or $7$.

__The faces at $CD$.__ Let $\{AC,BC\}$ and $\{AD,BD\}$ be the two pairs. If $CD=7$, the pairs are $\{18,27\}$ and $\{36,13\}$, and the faces $ACD$, $BCD$ each take one number from each pair. Their differences, $|18-13|$, $|27-36|$ or $|27-13|$, $|18-36|$, include one at least $9$, and a triangle with side $7$ needs a difference below $7$. If $CD=13$, take $AC=18$, $BC=27$, $AD=7$, $BD=36$: the faces at $CD$ are $18,7,13$ and $27,36,13$, both valid.

__The solid.__ Every face passing is not enough, by {{ref:exists}}. With $\mathbf u=\overrightarrow{AB}$, the dot products are $\mathbf u\cdot\mathbf v=638$, $\mathbf u\cdot\mathbf w=217$, $\mathbf v\cdot\mathbf w=102$, and the Gram determinant is positive, so the tetrahedron exists ({{ref:fig:ahsme88}}). The answer is $CD=13$, choice $\boxed{\text{(B)}}$.

{{fig:ahsme88}}`
    },
    "p-short": {
      kind: "practice",
      problem: String.raw`Triangle $ABC$ is equilateral with side $2\sqrt3$, and $DB=DC=\tfrac52$ as in {{ref:e-regular}}, but now $DA=2$. Find the volume of $ABCD$.`,
      answer: "3sqrt(29)/8",
      solution: String.raw`The foot of $D$ is no longer the center, so use {{ref:gram}}. At $A$: $|\mathbf u|^2=|\mathbf v|^2=12$, $|\mathbf w|^2=4$, $\mathbf u\cdot\mathbf v=6$, and
$$\mathbf u\cdot\mathbf w=\mathbf v\cdot\mathbf w=\tfrac12\left(12+4-\tfrac{25}4\right)=\tfrac{39}8.$$
With $c=\tfrac{39}8$, expanding along the first row,
$$\begin{aligned}\det G&=12\left(48-c^2\right)-6\left(24-c^2\right)-6c^2\\&=432-12c^2=\tfrac{2{,}349}{16}.\end{aligned}$$
It is positive, so the solid exists, and
$$V=\frac{\sqrt{2{,}349}}{4\cdot6}=\frac{9\sqrt{29}}{24}=\boxed{\frac{3\sqrt{29}}8}.$$

__Check.__ The height is $\sqrt{\det G/\det G_2}=\sqrt{\tfrac{2{,}349}{1{,}728}}=\tfrac{\sqrt{87}}8$, and $\tfrac13\cdot3\sqrt3\cdot\tfrac{\sqrt{87}}8=\tfrac{\sqrt{261}}8=\tfrac{3\sqrt{29}}8$. The foot of $D$ has moved from the center toward $A$ ({{ref:fig:short}}).

{{fig:short}}`
    },
    "p-collapse": {
      kind: "practice",
      problem: String.raw`Four points have $AB=3$, $BC=4$, $CA=7$, $AD=5$ and $CD=6$. Find $BD$.`,
      answer: "2sqrt(217)/7",
      solution: String.raw`The first face collapses: $AB+BC=CA$, so $B$ is on the segment $AC$ with $B=\tfrac47A+\tfrac37C$. The method of Section 1 cannot divide by $c_2=0$, so relabel and start from the triangle $ACD$, which is a genuine triangle ($5+6>7$). Then $B$ is fixed by its position on $AC$, and with $D$ as origin,
$$\begin{aligned}BD^2&=\left|\tfrac47\mathbf a+\tfrac37\mathbf c\right|^2\\&=\tfrac{16}{49}\cdot25+\tfrac9{49}\cdot36+\tfrac{24}{49}\,\mathbf a\cdot\mathbf c,\end{aligned}$$
with $\mathbf a=\overrightarrow{DA}$, $\mathbf c=\overrightarrow{DC}$ and $\mathbf a\cdot\mathbf c=\tfrac12(25+36-49)=6$. So $BD^2=\tfrac{400+324+144}{49}=\tfrac{124}7$, and $BD=\boxed{\tfrac{2\sqrt{217}}7}$. This is Stewart's theorem, $BD^2=\tfrac47\cdot25+\tfrac37\cdot36-\tfrac47\cdot\tfrac37\cdot49$.

The four points always lie in a plane, since three of them are collinear, and $BD$ is determined although the data describe no solid ({{ref:fig:collapse}}).

{{fig:collapse}}`
    },
    "c-weights": {
      kind: "checkpoint",
      answer: "A",
      q: String.raw`$P$ is a point inside a regular tetrahedron of edge $1$. What is the sum of its distances to the four faces?`,
      choices: [String.raw`$\tfrac{\sqrt6}3$, the height, for every $P$`, String.raw`It depends on $P$.`, String.raw`$\tfrac{\sqrt6}{12}$, the inradius`, String.raw`$\tfrac{\sqrt3}2$`],
      solution: String.raw`All four faces have the same area $S$, so {{ref:heights}} gives $S\left(d_A+d_B+d_C+d_D\right)=3V=S\,h$, where $h$ is the height ({{ref:fig:c-weights}}). The sum is $h=\sqrt{1-\tfrac13}=\tfrac{\sqrt6}3$ for every interior point, since the foot of a vertex is the center of the opposite face, at distance $\tfrac1{\sqrt3}$ from its vertices. The inradius $\tfrac{\sqrt6}{12}$ is the value of each distance at the incenter, a quarter of the sum.

{{fig:c-weights}}`
    },
    "e-aime24": {
      kind: "example",
      slug: "2024-aime-i-14",
      title: String.raw`The inradius of a tetrahedron in a box`,
      solution: String.raw`Opposite edges are equal, so by {{ref:box}} the tetrahedron sits in a box. With $a^2=41$, $b^2=80$, $c^2=89$ the box has squared edges
$$\begin{aligned}\tfrac12(80+89-41)&=64,\\\tfrac12(41+89-80)&=25,\\\tfrac12(41+80-89)&=16,\end{aligned}$$
so it is $8\times5\times4$ ({{ref:fig:box24}}). The box has volume $160$ and the tetrahedron $V=\tfrac{160}3$.

Each face cuts a corner off the box: its three vertices are the neighbors of one corner of the box. For a box $p\times q\times r$ with that corner at the origin they are $(p,0,0)$, $(0,q,0)$, $(0,0,r)$, and the cross product of $(-p,q,0)$ and $(-p,0,r)$ is $(qr,pr,pq)$, so its area is $\tfrac12\sqrt{q^2r^2+p^2r^2+p^2q^2}$. Here that is $\tfrac12\sqrt{400+1{,}024+1{,}600}=\tfrac12\sqrt{3{,}024}=6\sqrt{21}$. By {{ref:heights}} the inradius is
$$r=\frac{3V}S=\frac{160}{24\sqrt{21}}=\frac{20\sqrt{21}}{63},$$
and $m+n+p=20+21+63=\boxed{104}$. The center of the box is the incenter, and it is inside, as the problem requires.

{{fig:box24}}`
    },
    "c-acute": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`Four points have $AB=CD=3$, $AC=BD=4$ and $AD=BC=5$. What are they?`,
      choices: [String.raw`The vertices of a tetrahedron with right-triangle faces`, String.raw`The vertices of a $3\times4$ rectangle`, String.raw`There are no such points.`, String.raw`The vertices of a regular tetrahedron`],
      solution: String.raw`The triangle $3$, $4$, $5$ is right, not acute ({{ref:fig:c-acute}}). The squared box edges of {{ref:box}} are $\tfrac12(16+25-9)=16$, $\tfrac12(9+25-16)=9$ and $\tfrac12(9+16-25)=0$, so the box is flat: a $4\times3$ rectangle whose diagonals are $5$. Indeed $A=(0,0)$, $B=(3,0)$, $D=(3,4)$, $C=(0,4)$ has all six distances. There is no tetrahedron with four congruent right-triangle faces.

{{fig:c-acute}}`
    },
    "e-circ": {
      kind: "example",
      problem: String.raw`Find the circumcenter and circumradius of the tetrahedron with $A=(0,0,0)$, $B=(4,0,0)$, $C=(0,3,0)$ and $D=(1,2,2)$, the tetrahedron of {{ref:e-recon}}. Is the circumcenter inside?`,
      title: String.raw`A circumcenter outside the solid`,
      solution: String.raw`With $A$ at the origin, the conditions $|X-A|^2=|X-B|^2$ and its partners become $2X\cdot B=|B|^2$, $2X\cdot C=|C|^2$ and $2X\cdot D=|D|^2$:
$$8x=16,\qquad6y=9,\qquad2(x+2y+2z)=9.$$
So $x=2$, $y=\tfrac32$ and $2+3+2z=\tfrac92$, $z=-\tfrac14$. The circumcenter is $\left(2,\tfrac32,-\tfrac14\right)$, and $R^2=4+\tfrac94+\tfrac1{16}=\tfrac{101}{16}$, so $R=\boxed{\tfrac{\sqrt{101}}4}$ ({{ref:fig:circ}}).

It is not inside. The face $ABC$ is in the plane $z=0$ and $D$ is above it, so the interior is in $z>0$, and the circumcenter has $z<0$. The angle at $A$ in the face $ABC$ is right, so the center of that face's circle is the midpoint $\left(2,\tfrac32,0\right)$ of $BC$, and the circumcenter is just below it.`
    },
    "p-bmt20": {
      kind: "practice",
      slug: "2020-bmt-geometry-6",
      answer: "252",
      solution: String.raw`Four congruent faces force equal opposite edges: the tetrahedron has two edges $6$, which must be opposite, and four edges $5$. The triangle $6$, $5$, $5$ is acute ($25+25>36$), so {{ref:box}} applies, with squared box edges
$$\begin{aligned}\tfrac12(25+25-36)&=7,\\\tfrac12(36+25-25)&=18,\ \text{and }18\end{aligned}$$
({{ref:fig:bmt20}}). The box has volume $\sqrt{7\cdot18\cdot18}=18\sqrt7$, and $V=6\sqrt7$, so $V^2=\boxed{252}$.

{{fig:bmt20}}`
    },
    "p-amc24a": {
      kind: "practice",
      slug: "2024-amc-12a-24",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`__The faces are acute.__ A disphenoid has equal opposite edges, so by {{ref:box}} its face must be acute; conversely every acute triangle is the face of one. So the question is the least area of an acute scalene triangle with integer sides $a<b<c$.

__The smallest sides.__ Acute means $a^2+b^2>c^2\ge(b+1)^2$, so $a^2>2b+1\ge2a+3$, which fails for $a\le3$. So $a\ge4$ and $b\ge5$.

__The least area.__ For fixed $a$ and $b$ the area $\tfrac12ab\sin C$ is least when $c$ is least, $c=b+1$, since the largest angle $C$ lies between $60^\circ$ and $90^\circ$, where the sine increases. With $c=b+1$, Heron's formula gives
$$16K^2=\left((2b+1)^2-a^2\right)\left(a^2-1\right).$$
This increases with $b$. As a function of $a^2$ it is a parabola whose peak is at $a^2=2b^2+2b+1$, beyond the allowed $a^2<b^2$, so it increases with $a$ too. The least area is at $(4,5,6)$, with $16K^2=(121-16)\cdot15=1{,}575$ and $K=\tfrac{15\sqrt7}4$ ({{ref:fig:amc24a}}). The surface area is $4K=15\sqrt7$, choice $\boxed{\text{(D)}}$.

The tempting $3$, $4$, $5$ triangle is right, and its box is flat, as in {{ref:c-acute}}.

{{fig:amc24a}}`
    },
    "p-amc08": {
      kind: "practice",
      slug: "2008-amc-12a-18",
      prompt: "Enter the letter of your choice.",
      answer: "C",
      solution: String.raw`Let the vertices be $(a,0,0)$, $(0,b,0)$, $(0,0,c)$. The sides give
$$\begin{aligned}a^2+b^2&=25,\\b^2+c^2&=36,\\a^2+c^2&=49.\end{aligned}$$
The sum is $2\left(a^2+b^2+c^2\right)=110$, so $a^2=55-36=19$, $b^2=6$ and $c^2=30$ ({{ref:fig:amc08}}). The tetrahedron $OABC$ is a corner of the box $a\times b\times c$, with volume
$$\frac{abc}6=\frac{\sqrt{19\cdot6\cdot30}}6=\frac{6\sqrt{95}}6=\sqrt{95},$$
choice $\boxed{\text{(C)}}$. The triangle $5$, $6$, $7$ is acute, which is why all three squares are positive.

{{fig:amc08}}`
    },
    "p-amc19": {
      kind: "practice",
      slug: "2019-amc-10a-21",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`The plane of the triangle cuts the sphere in a circle, and a side tangent to the sphere touches it at a point of that circle, so the circle is tangent to the three sides: it is the incircle ({{ref:fig:amc19}}). The triangle $15$, $15$, $24$ has height $\sqrt{225-144}=9$, area $108$ and semiperimeter $27$, so its inradius is $4$. The center $O$ is above the incenter, at distance $\sqrt{6^2-4^2}=2\sqrt5$ from the plane, choice $\boxed{\text{(D)}}$.

{{fig:amc19}}`
    },
    "e-amc08b": {
      kind: "example",
      slug: "2008-amc-12b-18",
      title: String.raw`A height from two face areas`,
      solution: String.raw`The square has side $14$. The face $ABE$ has area $105$ on the base $AB=14$, so $E$ is at distance $15$ from the line $AB$, and likewise at distance $13$ from the line $CD$.

Take the plane through $E$ perpendicular to $AB$. It is perpendicular to $CD$ too, and it meets the pyramid in a triangle whose sides are the two face heights $15$ and $13$ and the side $14$ of the square between the lines ({{ref:fig:amc08b}}). This is the $13$-$14$-$15$ triangle, of area $84$, so its height on the side $14$ is $12$, and that is the height of $E$ above the base. The volume is
$$\tfrac13\cdot196\cdot12=784,$$
choice $\boxed{\text{(E)}}$.

In the language of {{ref:dihedral}}: the dihedral angle $\theta$ along $AB$ has $\sin\theta=\tfrac{12}{15}=\tfrac45$, and the faces $ABE$ and $ABCD$ give $V=\tfrac{2\cdot105\cdot196\cdot\frac45}{3\cdot14}=784$. The foot of the height is at distance $9$ from $AB$, inside the square, so the angle along $AB$ is acute.`
    },
    "e-dihed": {
      kind: "example",
      problem: String.raw`Tetrahedron $ABCD$ has $AB=4$, $AC=\sqrt{10}$, $BC=3\sqrt2$, $AD=\sqrt{34}$ and $BD=\sqrt{26}$, and the dihedral angle $\theta$ along $AB$ has $\sin\theta=\tfrac45$. Find the volume and every possible value of $CD$.`,
      title: String.raw`The same sine, two solids`,
      solution: String.raw`__The faces.__ Put $A=(0,0,0)$ and $B=(4,0,0)$. The foot of $C$ on $AB$ is at $x=\tfrac{10+16-18}8=1$, and $C$ is at distance $\sqrt{10-1}=3$ from the line, so $S_1=\tfrac12\cdot4\cdot3=6$. The foot of $D$ is at $x=\tfrac{34+16-26}8=3$, at distance $\sqrt{34-9}=5$, so $S_2=10$ ({{ref:fig:dihed}}).

__The volume.__ By {{ref:dihedral}},
$$V=\frac{2\cdot6\cdot10\cdot\frac45}{3\cdot4}=\boxed{8},$$
for either value of $\theta$.

__The two angles.__ Take $C=(1,3,0)$. The perpendicular from $D$ to $AB$ has length $5$ and makes the angle $\theta$ with the direction $(0,1,0)$ of the perpendicular from $C$, so $D=(3,5\cos\theta,5\sin\theta)=(3,\pm3,4)$, with $\cos\theta=\pm\tfrac35$. Then
$$CD^2=4+(3\mp3)^2+16=20\ \text{or}\ 56.$$
So $CD=\boxed{2\sqrt5}$ when $\theta$ is acute and $\boxed{2\sqrt{14}}$ when it is obtuse. The dot product of the perpendiculars, $\pm9$, has the sign of $\cos\theta$, and it is what the data must supply to tell the two solids apart.`
    },
    "c-supp": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`Triangles $ABC$ and $ABD$ share the edge $AB=4$ and have areas $6$ and $10$. They are hinged along $AB$. For how many values of $CD$ does the tetrahedron $ABCD$ have volume $10$?`,
      choices: [String.raw`None`, String.raw`One`, String.raw`Two`, String.raw`Infinitely many`],
      solution: String.raw`One ({{ref:fig:c-supp}}). The volume is $\tfrac{2\cdot6\cdot10\sin\theta}{3\cdot4}=10\sin\theta$, and it equals $10$ only for $\theta=90^\circ$. The two triangles are fixed, so $\theta$ decides $CD$. Any volume between $0$ and $10$ comes from two angles, $\theta$ and $180^\circ-\theta$, and so from two values of $CD$.

{{fig:c-supp}}`
    },
    "c-proj": {
      kind: "checkpoint",
      answer: "A",
      q: String.raw`Every dihedral angle of a regular tetrahedron is the same angle $\theta$. What does {{ref:project}} give for $\cos\theta$?`,
      choices: [String.raw`$\tfrac13$`, String.raw`$\tfrac12$`, String.raw`$\tfrac{\sqrt3}3$`, String.raw`$\tfrac{2\sqrt2}3$`],
      solution: String.raw`All four faces have the same area $S$, so $S=3S\cos\theta$ and $\cos\theta=\tfrac13$ ({{ref:fig:c-proj}}). The value $\tfrac{2\sqrt2}3$ is $\sin\theta$. The angle, about $70.5^\circ$, is not the $60^\circ$ of the faces.

{{fig:c-proj}}`
    },
    "p-aime13": {
      kind: "practice",
      slug: "2013-aime-i-7",
      answer: "41",
      solution: String.raw`Put the corner at the origin with the box along the axes, of size $12\times16\times h$. The three face centers are $(6,8,0)$, $(6,0,\tfrac h2)$ and $(0,8,\tfrac h2)$.

The area vector of a triangle has as components the areas of its projections onto the three coordinate planes, so its squared area is the sum of their squares ({{ref:fig:aime13}}). The projections are triangles with legs $6$ and $8$, $6$ and $\tfrac h2$, and $8$ and $\tfrac h2$, of areas $24$, $\tfrac{3h}2$ and $2h$. So
$$30^2=24^2+\tfrac94h^2+4h^2=576+\tfrac{25}4h^2,$$
which gives $h^2=\tfrac{1{,}296}{25}$ and $h=\tfrac{36}5$. So $m+n=\boxed{41}$.

{{fig:aime13}}`
    },
    "p-hmmt15": {
      kind: "practice",
      slug: "2015-hmmt-february-geometry-7",
      answer: "17/144",
      solution: String.raw`Put the base center at the origin with $A=(-6,-6,0)$, $C=(6,6,0)$, $D=(-6,6,0)$ and $E=\left(0,0,\tfrac12\right)$. The face $ADE$ contains the line $x=-6$ of the base and $E$, so it is the plane $x-12z=-6$; the face $CDE$ is the plane $y+12z=6$ ({{ref:fig:hmmt15}}). Their normals $(1,0,-12)$ and $(0,1,12)$ have
$$\cos\varphi=\frac{-144}{145},$$
so the planes meet at angles with $|\cos|=\tfrac{144}{145}$. The acute one has $\sin\alpha=\sqrt{1-\tfrac{144^2}{145^2}}=\tfrac{17}{145}$, and $\tan\alpha=\boxed{\tfrac{17}{144}}$.

The dihedral angle of the solid along $DE$ is the obtuse one, close to $180^\circ$ because the pyramid is very flat; the problem asks for its supplement.

{{fig:hmmt15}}`
    },
    "p-hmmt18": {
      kind: "practice",
      slug: "2018-hmmt-february-geometry-4",
      answer: "sqrt(3)/6",
      solution: String.raw`$BM$ is the median of the equilateral triangle, so $MA=MC=1$, $MB=\sqrt3$, and $MA$ and $MC$ are perpendicular to $MB$. Folding along $BM$ keeps both right angles, so $MB$ stays perpendicular to the plane $MAC$ ({{ref:fig:hmmt18}}). With $\varphi=\angle AMC$, the dihedral angle along $MB$,
$$V=\tfrac13\cdot\tfrac12\cdot1\cdot1\cdot\sin\varphi\cdot\sqrt3=\frac{\sqrt3}6\sin\varphi,$$
which is also {{ref:dihedral}} with two faces of area $\tfrac{\sqrt3}2$ on the edge $\sqrt3$. As $\varphi$ goes from $180^\circ$ down to $0^\circ$, where $A$ and $C$ touch, it passes $90^\circ$, so the largest volume is $\boxed{\tfrac{\sqrt3}6}$, when $AC=\sqrt2$.

{{fig:hmmt18}}`
    },
    "e-bead": {
      kind: "example",
      slug: "2003-hmmt-february-geometry-6",
      title: String.raw`A bead and a ball with equal sections`,
      solution: String.raw`Let the hole run along the $y$-axis through the center. The plane at height $y$ cuts the sphere in a disk of radius $\sqrt{169-y^2}$ and the hole in a disk of radius $5$. For $|y|\le12$ the first is the larger, and the bead's section is an annulus of area
$$\pi\left(169-y^2\right)-25\pi=\pi\left(144-y^2\right).$$
For $|y|>12$ the hole contains the whole section, and the bead has none. A sphere of radius $12$ about the same center has exactly the same sections: a disk of area $\pi\left(144-y^2\right)$ for $|y|\le12$ and nothing beyond ({{ref:fig:bead}}). By {{ref:cav}} the bead has the volume of a sphere of radius $12$, and molding keeps the volume, so the new sphere has radius $\boxed{12}$.

Only the length $24$ of the hole mattered: any sphere with any hole of length $24$ leaves the same volume.

{{fig:bead}}`
    },
    "e-cube": {
      kind: "example",
      problem: String.raw`The unit cube $0\le x,y,z\le1$ is cut by the plane $x+y+z=t$. Find the area of the section for each $t$ in $[0,3]$, the largest section, and the volume of the slab $1\le x+y+z\le2$.`,
      title: String.raw`The sections of a cube across its diagonal`,
      solution: String.raw`__The first piece.__ For $0\le t\le1$ the plane meets only the constraints $x,y,z\ge0$, and the section is the triangle with vertices $(t,0,0)$, $(0,t,0)$, $(0,0,t)$. It is equilateral with side $t\sqrt2$, so its area is $\tfrac{\sqrt3}4\cdot2t^2=\tfrac{\sqrt3}2t^2$.

__The middle piece, by subtraction.__ For $1\le t\le2$ start from the same triangle in the plane, of area $\tfrac{\sqrt3}2t^2$, and remove what the upper bounds cut off. The part with $x>1$ is the triangle $(x-1)+y+z=t-1$, of area $\tfrac{\sqrt3}2(t-1)^2$, and likewise for $y$ and $z$. Two of these caps would overlap only where $x>1$ and $y>1$, which needs $t>2$. So the area is
$$\tfrac{\sqrt3}2\left(t^2-3(t-1)^2\right),$$
a hexagon.

__The last piece, by symmetry.__ The map $(x,y,z)\mapsto(1-x,1-y,1-z)$ carries the cube to itself and the level $t$ to $3-t$, so for $2\le t\le3$ the area is $\tfrac{\sqrt3}2(3-t)^2$ ({{ref:fig:cube}}). The three quadratics agree at $t=1$ and $t=2$.

__The largest section.__ The middle quadratic is $\tfrac{\sqrt3}2\left(-2t^2+6t-3\right)$, largest at $t=\tfrac32$, where it is $\tfrac{3\sqrt3}4$: the regular hexagon through the midpoints of six edges, with side $\tfrac{\sqrt2}2$.

__The slab, by decomposition.__ The part with $x+y+z\le1$ is the corner tetrahedron with legs $1$, of volume $\tfrac16$, and by the symmetry the part with $x+y+z\ge2$ has the same volume. The slab has volume $1-\tfrac26=\boxed{\tfrac23}$. Its thickness is not $1$ but $\tfrac1{\sqrt3}$, the distance between the planes $t=1$ and $t=2$.

{{fig:cube}}`
    },
    "c-cav": {
      kind: "checkpoint",
      answer: "A",
      q: String.raw`A hemisphere of radius $R$ stands on its flat face. Which solid has a section of the same area at every height from $0$ to $R$?`,
      choices: [String.raw`A cylinder of radius $R$ and height $R$ with a cone removed whose apex is the center of the bottom face`, String.raw`The same cylinder with a cone removed whose apex is the center of the top face`, String.raw`A cylinder of radius $R$ and height $\tfrac23R$`, String.raw`A cone of base radius $R$ and height $2R$`],
      solution: String.raw`At height $h$ the hemisphere has a section of area $\pi(R^2-h^2)$ ({{ref:fig:c-cav}}). The first solid has the ring $\pi R^2-\pi h^2$ there, because a cone with its apex at the bottom and base radius $R$ at height $R$ has radius $h$ at height $h$. All four solids have volume $\tfrac23\pi R^3$, but in the other three the sections differ: equal volumes do not give equal sections. In the second one the full section $\pi R^2$ is at the top.

{{fig:c-cav}}`
    },
    "p-pumac13b": {
      kind: "practice",
      slug: "2013-pumac-division-b-geometry-3",
      answer: "432",
      solution: String.raw`Put the cube at $-1\le x,y,z\le1$. A plane through the center gives a section that is symmetric about the center, so it has an even number of sides, each on a different face: $4$ or $6$.

__Squares.__ A quadrilateral section misses two opposite faces, say $z=\pm1$, so its vertices are on the four vertical edges, at heights $z(x,y)=-(\alpha x+\beta y)$ for $(x,y)=(\pm1,\pm1)$. Its diagonals have squared lengths $8+4(\alpha+\beta)^2$ and $8+4(\alpha-\beta)^2$, and its sides $4+4\alpha^2$ and $4+4\beta^2$. A square needs equal diagonals, so $\alpha\beta=0$, and equal sides, so $|\alpha|=|\beta|$. So $\alpha=\beta=0$: the three sections parallel to the faces, squares of area $4$.

__Hexagons.__ The six sides lie on the six faces, and opposite sides are parallel. With unit normal $\mathbf n=(n_1,n_2,n_3)$, the side on the face $x=1$ has direction $\mathbf n\times\mathbf e_1$, and
$$\frac{|(\mathbf n\times\mathbf e_1)\cdot(\mathbf n\times\mathbf e_2)|}{|\mathbf n\times\mathbf e_1||\mathbf n\times\mathbf e_2|}=\frac{|n_1n_2|}{\sqrt{\left(1-n_1^2\right)\left(1-n_2^2\right)}}.$$
In a regular hexagon each pair of side directions meets at $60^\circ$, so this is $\tfrac12$. With $X=n_1^2$, $Y=n_2^2$, $Z=n_3^2$ adding to $1$, the condition is $4XY=(X+Z)(Y+Z)=XY+Z$, so $Z=3XY$, and likewise $X=3YZ$ and $Y=3XZ$. None is $0$, since a zero coordinate makes the plane parallel to an edge and the section a quadrilateral. Multiplying the first two, $XZ=9XY^2Z$, so $Y^2=\tfrac19$, and likewise all three are $\tfrac13$. So $\mathbf n$ is along a space diagonal: four planes, each cutting the regular hexagon through six edge midpoints, with side $\sqrt2$ and area $\tfrac{3\sqrt3}2\cdot2=3\sqrt3$ ({{ref:fig:pumac13b}}).

The total is $12+12\sqrt3$, so $a=12$, $b=3$, $c=12$ and $abc=\boxed{432}$.

{{fig:pumac13b}}`
    },
    "p-aime98": {
      kind: "practice",
      slug: "1998-aime-11",
      answer: "525",
      solution: String.raw`Put $A=(0,0,0)$, $B=(20,0,0)$, $C=(20,20,0)$, $D=(20,20,20)$. Then $P=(5,0,0)$, $Q=(20,15,0)$ and $R=(20,20,10)$, and
$$\begin{aligned}&(Q-P)\times(R-P)\\&\quad=(15,15,0)\times(15,20,10)\\&\quad=(150,-150,75),\end{aligned}$$
so the plane is $2x-2y+z=10$. It meets six edges of the cube: at $P$, $Q$, $R$, and at $(15,20,20)$, $(0,5,20)$ and $(0,0,10)$ ({{ref:fig:aime98}}).

Project the hexagon onto the face $z=0$. The projection is the square of side $20$ minus two right triangles with legs $15$, at the corners $(20,0)$ and $(0,20)$, so its area is $400-225=175$. Projecting a plane figure multiplies its area by the cosine of the angle between the planes (Section 4), here $\tfrac{|(2,-2,1)\cdot(0,0,1)|}{3}=\tfrac13$. The section has area $3\cdot175=\boxed{525}$.

{{fig:aime98}}`
    },
    "p-chmmc16": {
      kind: "practice",
      slug: "2016-chmmc-individual-12",
      answer: "22/3",
      solution: String.raw`The face of $T$ opposite $(2a,2a,2a)$ is the plane $x+y+z=-2a$, and $T$ is on the side $x+y+z\ge-2a$; the other three faces are $x+y-z=2a$, $x-y+z=2a$ and $-x+y+z=2a$, with $T$ on the side $\le2a$. Each face plane meets the cube near one corner. For example, $x+y-z\le2a$ fails in the cube only near $(a,a,-a)$, where $x+y-z=3a$, and the part cut off is the corner tetrahedron with legs $a$ along the three edges there, of volume $\tfrac{a^3}6$ ({{ref:fig:chmmc16}}). The four corners $(a,a,-a)$, $(a,-a,a)$, $(-a,a,a)$, $(-a,-a,-a)$ are pairwise nonadjacent, and corners with legs $a$ at nonadjacent vertices of a cube of edge $2a$ do not overlap. So the intersection has volume
$$8a^3-4\cdot\frac{a^3}6=\frac{22}3a^3,$$
and $k=\boxed{\tfrac{22}3}$.

{{fig:chmmc16}}`
    },
    "p-wedge": {
      kind: "practice",
      problem: String.raw`A solid cylinder has radius $6$ and height $12$. A plane meets its bottom disk in a single point of the rim and its top disk in the diametrically opposite point of the rim, cutting the cylinder into two pieces. The volume of the piece below the plane is $k\pi$. Find $k$.`,
      answer: "216",
      solution: String.raw`Put the cylinder at $x^2+y^2\le36$, $0\le z\le12$, with the plane $z=x+6$, which touches the bottom only at $(-6,0,0)$ and the top only at $(6,0,12)$. Cut both pieces by the planes $x=s$ for $-6\le s\le6$. The lower piece has the section $|y|\le\sqrt{36-s^2}$, $0\le z\le s+6$, of area $2\sqrt{36-s^2}\,(s+6)$. The upper piece at $x=-s$ has the section $-s+6\le z\le12$, of the same width and height $s+6$.

So the lower piece and the mirror image of the upper piece in the plane $x=0$ have equal sections at every level, and by {{ref:cav}} equal volumes. Each is half the cylinder, $\tfrac12\cdot\pi\cdot36\cdot12=216\pi$, and $k=\boxed{216}$ ({{ref:fig:wedge}}). The same follows from the half-turn about the line through the center of the cylinder parallel to the $y$-axis, which maps the cylinder and the plane to themselves and swaps the pieces.

{{fig:wedge}}`
    },
    "e-aime83": {
      kind: "example",
      slug: "1983-aime-11",
      title: String.raw`A prismatoid with an edge on top`,
      solution: String.raw`Put the base at $[0,s]\times[0,s]$ and the upper edge, of length $2s$, above the line $y=\tfrac s2$, from $\left(-\tfrac s2,\tfrac s2,h\right)$ to $\left(\tfrac{3s}2,\tfrac s2,h\right)$, centered over the square. The edge from $(0,0,0)$ to $\left(-\tfrac s2,\tfrac s2,h\right)$ has squared length $\tfrac{s^2}2+h^2=s^2$, so $h=\tfrac s{\sqrt2}$.

All the vertices lie in two parallel planes, so {{ref:prismatoid}} applies, with $A_0=s^2$ and $A_1=0$. The middle section is the average of the square and the segment: in $x$ from $\tfrac12\left(0-\tfrac s2\right)$ to $\tfrac12\left(s+\tfrac{3s}2\right)$, a width $\tfrac{3s}2$, and in $y$ from $\tfrac s4$ to $\tfrac{3s}4$, a height $\tfrac s2$. So $A_m=\tfrac34s^2$ ({{ref:fig:aime83}}), and
$$V=\frac h6\left(s^2+3s^2+0\right)=\frac23s^2h=\frac{\sqrt2}3s^3.$$
With $s=6\sqrt2$, $s^3=432\sqrt2$ and $V=\boxed{288}$.

{{fig:aime83}}`
    },
    "c-mid": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`A prismatoid has as its lower end a square of side $2$, and as its upper end the same square turned $45^\circ$ about the axis through the centers. What is its middle section?`,
      choices: [String.raw`A square of side $2$`, String.raw`The overlap of the two squares seen from above`, String.raw`A regular octagon of side $1$`, String.raw`A disk`],
      solution: String.raw`The middle section is the average of the two ends ({{ref:fig:c-mid}}). Averaging adds edges: the edges of both squares, all of length $2$, in eight directions $45^\circ$ apart, halved. So it is a regular octagon of side $1$. The overlap of the squares is also a regular octagon, but with side $2\sqrt2-2$, and it is smaller: the average reaches out to $\tfrac1{2\sin22.5^\circ}\approx1.31$ from the axis, while the overlap reaches only about $1.08$.

{{fig:c-mid}}`
    },
    "e-smt24": {
      kind: "example",
      slug: "2024-smt-geometry-9",
      title: String.raw`An antiprism and its prism`,
      solution: String.raw`Let the hexagons have side $1$ and be $h$ apart. All the vertices of the antiprism lie in the two planes, so {{ref:prismatoid}} applies. The ends have area $\tfrac{3\sqrt3}2$ each.

The middle section is the average of the hexagon and the hexagon turned $30^\circ$. Its edges are the twelve edges of the two hexagons, of length $1$ in twelve directions $30^\circ$ apart, halved: a regular $12$-gon of side $\tfrac12$ ({{ref:fig:smt24}}). Its circumradius $\rho$ satisfies $\tfrac12=2\rho\sin15^\circ$, so $\rho=\tfrac1{4\sin15^\circ}=\tfrac{\sqrt6+\sqrt2}4=\cos15^\circ$, and its area is
$$12\cdot\tfrac12\rho^2\sin30^\circ=3\rho^2=\tfrac32\left(1+\cos30^\circ\right)=\tfrac{6+3\sqrt3}4.$$
So
$$\begin{aligned}V&=\frac h6\left(3\sqrt3+6+3\sqrt3\right)\\&=h\left(1+\sqrt3\right),\end{aligned}$$
and the prism has volume $\tfrac{3\sqrt3}2h$. The ratio is
$$\frac{2\left(1+\sqrt3\right)}{3\sqrt3}=\boxed{\frac{6+2\sqrt3}9},$$
for every height.

{{fig:smt24}}`
    },
    "c-twist": {
      kind: "checkpoint",
      answer: "A",
      q: String.raw`Two congruent equilateral triangles of area $A$ lie in parallel planes $h$ apart, with centers on a common perpendicular, and the upper one is turned $60^\circ$. How does the volume of their convex hull compare with the prism $Ah$ on either triangle?`,
      choices: [String.raw`It is $\tfrac43Ah$.`, String.raw`It is $Ah$.`, String.raw`It is $\tfrac23Ah$.`, String.raw`It is $\tfrac32Ah$.`],
      solution: String.raw`The turned triangle is the original one reflected through its center ({{ref:fig:c-twist}}). Averaging a triangle with its reflection gives a hexagon whose edges are the six edges of the two triangles, halved: a regular hexagon of side $\tfrac s2$ for a triangle of side $s$, with area $6\cdot\tfrac{\sqrt3}4\cdot\tfrac{s^2}4=\tfrac32A$. By {{ref:prismatoid}},
$$V=\frac h6\left(A+4\cdot\tfrac32A+A\right)=\frac43Ah.$$
The middle section is larger than the ends, so the twisted prism is larger than the straight one.

{{fig:c-twist}}`
    },
    "p-amc25": {
      kind: "practice",
      slug: "2025-amc-12a-20",
      prompt: "Enter the letter of your choice.",
      answer: "C",
      solution: String.raw`By symmetry the top edge of length $7$ is centered over the $13\times8$ base: put the base at $[0,13]\times[0,8]$ and the top edge from $(3,4,h)$ to $(10,4,h)$. The edge from $(0,0,0)$ to $(3,4,h)$ has length $13$, so $9+16+h^2=169$ and $h=12$.

The solid is a prismatoid with $A_0=104$ and $A_1=0$. Its middle section is the average of the rectangle and the segment, from $\tfrac32$ to $\tfrac{23}2$ in $x$ and from $2$ to $6$ in $y$: a $10\times4$ rectangle ({{ref:fig:amc25}}). By {{ref:prismatoid}},
$$V=\frac{12}6\left(104+4\cdot40+0\right)=528,$$
choice $\boxed{\text{(C)}}$.

{{fig:amc25}}`
    },
    "p-twist": {
      kind: "practice",
      problem: String.raw`A solid is the convex hull of the rectangle $|x|\le3$, $|y|\le1$ in the plane $z=0$ and the rectangle $|x|\le1$, $|y|\le3$ in the plane $z=3$. Find its volume.`,
      answer: "44",
      solution: String.raw`The vertices lie in the two planes, so {{ref:prismatoid}} applies, with $A_0=A_1=12$. The middle section is the average of the two rectangles: $|x|\le\tfrac12(3+1)=2$ and $|y|\le\tfrac12(1+3)=2$, a $4\times4$ square of area $16$, larger than either end ({{ref:fig:twist}}). So
$$V=\frac36\left(12+64+12\right)=\boxed{44}.$$
The tempting average of the ends times the height, $36$, is too small.

{{fig:twist}}`
    },
    "p-smt18": {
      kind: "practice",
      slug: "2018-smt-geometry-7",
      answer: "sqrt(2)/3",
      solution: String.raw`__The solid.__ $DEF$ is $ABC$ turned $60^\circ$, so the solid is the convex hull of two triangles as in {{ref:c-twist}}. Each vertex has four edges of length $1$: two in its own triangle and two of the drawn segments. So all twelve edges are $1$, and the solid is a regular octahedron resting on a face ({{ref:fig:smt18}}).

__The height.__ The projected hexagon $AFBDCE$ has the vertices of both triangles at distance $\tfrac1{\sqrt3}$ from the center, so adjacent ones, such as $A$ and $F$, are $\tfrac1{\sqrt3}$ apart. Then $AF^2=\tfrac13+h^2=1$ gives $h=\sqrt{\tfrac23}$.

__The volume.__ By {{ref:c-twist}},
$$V=\frac43\cdot\frac{\sqrt3}4\cdot\sqrt{\frac23}=\boxed{\frac{\sqrt2}3}.$$
Directly, the middle section is a regular hexagon of side $\tfrac12$, of area $\tfrac{3\sqrt3}8$, and $\tfrac h6\left(\tfrac{\sqrt3}4+\tfrac{3\sqrt3}2+\tfrac{\sqrt3}4\right)=\tfrac{\sqrt3}3h$, the same.

{{fig:smt18}}`
    },
    "e-pumac15": {
      kind: "example",
      slug: "2015-pumac-division-a-geometry-4",
      title: String.raw`Four balls in a tetrahedron: a bound and a witness`,
      solution: String.raw`__The region of centers.__ The regular tetrahedron of edge $1$ has height $\tfrac{\sqrt6}3$ and inradius $\rho=\tfrac{\sqrt6}{12}$. By {{ref:reduce}} the centers of balls of radius $r$ inside it fill the tetrahedron dilated about the center with ratio $\tfrac{\rho-r}\rho=1-2\sqrt6\,r$, whose edge is $1-2\sqrt6\,r$ ({{ref:fig:pumac15}}).

__The bound.__ Two of the centers are at least $2r$ apart, and two points of a tetrahedron are at most its longest edge apart, so
$$2r\le1-2\sqrt6\,r,\qquad r\le\frac1{2+2\sqrt6}=\frac{\sqrt6-1}{10}.$$
The argument used only two of the balls and assumed no symmetry.

__The witness.__ Put the four centers at the vertices of the reduced tetrahedron with $r=\tfrac{\sqrt6-1}{10}$. Each center is at distance exactly $r$ from three faces and farther from the fourth, so each ball is inside. The centers are pairwise $1-2\sqrt6\,r=2r$ apart, so the balls touch and do not overlap. The bound is attained: $r=\tfrac{\sqrt6-1}{10}$, and $a+b+c=6-1+10=\boxed{15}$.

{{fig:pumac15}}`
    },
    "c-reduce": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`A tetrahedron has inradius $1$ and longest edge $6$. What is the largest $r$ for which two balls of radius $r$ fit inside without overlapping?`,
      choices: [String.raw`$\tfrac12$`, String.raw`$\tfrac35$`, String.raw`$\tfrac34$`, String.raw`$1$`],
      solution: String.raw`By {{ref:reduce}} the centers lie in the tetrahedron scaled by $1-r$ about the incenter. Its longest edge is $6(1-r)$, and that is the greatest distance between two of its points. The centers must be at least $2r$ apart, so $2r\le6(1-r)$ and $r\le\tfrac34$. At $r=\tfrac34$ the centers are the ends of the longest edge of the scaled copy.`
    },
    "p-ahsme80": {
      kind: "practice",
      slug: "1980-ahsme-26",
      prompt: "Enter the letter of your choice.",
      answer: "E",
      solution: String.raw`The centers form a regular tetrahedron of edge $2$, with inradius $\tfrac{2\sqrt6}{12}=\tfrac{\sqrt6}6$. Each face of the large tetrahedron touches three of the balls, so it is at distance $1$ from three centers on the same side, and it is the plane of those centers moved outward by $1$. As in {{ref:reduce}}, run backward, the large tetrahedron is the tetrahedron of centers dilated about the common center to inradius $\tfrac{\sqrt6}6+1$ ({{ref:fig:ahsme80}}). Edge and inradius are in the ratio $\tfrac{12}{\sqrt6}=2\sqrt6$, so
$$s=2\sqrt6\left(\tfrac{\sqrt6}6+1\right)=2+2\sqrt6,$$
choice $\boxed{\text{(E)}}$.

{{fig:ahsme80}}`
    },
    "p-amc14": {
      kind: "practice",
      slug: "2014-amc-12a-17",
      prompt: "Enter the letter of your choice.",
      answer: "A",
      solution: String.raw`Put the box at $[0,4]\times[0,4]\times[0,h]$. Each small sphere touches three faces at a corner, so the centers are $(1,1,1)$ and its images. The large sphere has radius $2$, half the width, so its center is on the line $x=y=2$, and tangency to the four lower and the four upper small spheres puts it at the middle height $\tfrac h2$.

In the plane through two opposite vertical edges the picture is a $4\sqrt2\times h$ rectangle ({{ref:fig:amc14}}). Tangency of the spheres with radii $1$ and $2$ means the centers are $3$ apart:
$$1^2+1^2+\left(\tfrac h2-1\right)^2=9,$$
so $\tfrac h2-1=\sqrt7$ and $h=2+2\sqrt7$, choice $\boxed{\text{(A)}}$.

{{fig:amc14}}`
    },
    "p-box": {
      kind: "practice",
      problem: String.raw`Let $\mathcal B$ be the set of rectangular boxes with surface area $40$ and volume $16$. Find the radius of the smallest sphere that can contain each of the boxes in $\mathcal B$.`,
      answer: "sqrt(6)",
      hints: [String.raw`For a box with edges $a$, $b$, $c$, how large can one edge be if $ab+bc+ca=20$ and $abc=16$ and the other two edges are real?`],
      solution: String.raw`__The radius for one box.__ The smallest sphere around a box has its diagonal as a diameter, so it has radius $\tfrac12\sqrt{(a+b+c)^2-40}$, since $ab+bc+ca=20$. We need the largest $a+b+c$ over $\mathcal B$.

__Every edge is at most $4$.__ Fix one edge $c$. The other two have $ab=\tfrac{16}c$ and $a+b=\tfrac{20-16/c}c$, and they are real only if $(a+b)^2\ge4ab$. Multiplying by $c^4$,
$$\begin{aligned}&(20c-16)^2-64c^3\\&\quad=-16(c-4)\left(4c^2-9c+4\right)\ge0.\end{aligned}$$
For $c>4$ both factors are positive and the inequality fails. So $c\le4$, and so is every edge.

__The bound.__ With $a+b$ as above, the sum of the edges is $s=c+\tfrac{20}c-\tfrac{16}{c^2}$, and
$$\begin{aligned}s-8&=\frac{c^3-8c^2+20c-16}{c^2}\\&=\frac{(c-2)^2(c-4)}{c^2}\le0.\end{aligned}$$
So $a+b+c\le8$, with equality for the box $2\times2\times4$, which is in $\mathcal B$: $4+8+8=20$ and $2\cdot2\cdot4=16$ ({{ref:fig:boxr}}).

__The answer.__ Every box of $\mathcal B$ fits in a sphere of radius $\tfrac12\sqrt{64-40}=\sqrt6$, and the box $2\times2\times4$ fits in no smaller one. The radius is $\boxed{\sqrt6}$.

{{fig:boxr}}`
    },
    "e-aime23": {
      kind: "example",
      slug: "2023-aime-i-13",
      title: String.raw`Two parallelepipeds with the same faces`,
      solution: String.raw`__The data.__ With $p^2=21$ and $q^2=31$, every edge has squared length $a=\tfrac{52}4=13$ and every pair of edges at a vertex has dot product $\pm c$ with $c=\tfrac{10}4=\tfrac52$ ({{ref:fig:aime23}}).

__The two classes.__ By {{ref:rhombic}} the Gram determinants are
$$(a-c)^2(a+2c)=\tfrac{441}4\cdot18=\tfrac{3969}2$$
for the sign product $+1$, and
$$(a+c)^2(a-2c)=\tfrac{961}4\cdot8=1922$$
for $-1$. Both are positive, since $q^2=31<63=3p^2$, so there are two noncongruent solids, the two the problem promises.

__The ratio.__ The volumes are the square roots, $V_+=\tfrac{21}2\cdot3\sqrt2$ and $V_-=\tfrac{31}2\cdot2\sqrt2$, and
$$\frac{V_+}{V_-}=\frac{63}{62}.$$
So $m+n=\boxed{125}$. Expanding the two $3\times3$ determinants directly gives the same numbers, but the factored forms show why both exist and which is larger.

{{fig:aime23}}`
    },
    "c-sign": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`At one vertex of a parallelepiped the edge vectors satisfy $\mathbf u\cdot\mathbf v>0$, $\mathbf u\cdot\mathbf w<0$ and $\mathbf v\cdot\mathbf w<0$. At how many of its eight vertices are all three face angles acute?`,
      choices: [String.raw`$0$`, String.raw`$2$`, String.raw`$4$`, String.raw`$8$`],
      solution: String.raw`At the eight vertices the edge vectors are $\pm\mathbf u$, $\pm\mathbf v$, $\pm\mathbf w$ in all combinations. Replacing $\mathbf w$ by $-\mathbf w$ makes all three products positive, and so does replacing $\mathbf u$ and $\mathbf v$ by their negatives. Those are two opposite vertices. Any other choice of signs makes exactly two products negative, so the other six vertices have two obtuse angles and one acute one.`
    },
    "p-rhomb": {
      kind: "practice",
      problem: String.raw`Every face of a parallelepiped is a rhombus with diagonals $2$ and $2\sqrt3$. Find its volume.`,
      answer: "4sqrt(2)",
      solution: String.raw`Here $p^2=4$ and $q^2=12$, so $a=\tfrac{16}4=4$ and $c=\tfrac84=2$: the edges have length $2$, and the face angles are $60^\circ$ or $120^\circ$. By {{ref:rhombic}}:

- sign product $+1$: $\det G=(a-c)^2(a+2c)=4\cdot8=32$;
- sign product $-1$: $\det G=(a+c)^2(a-2c)=36\cdot0=0$.

The second class is flat: three edges of length $2$ at $120^\circ$ to each other lie in a plane, as in the figure ({{ref:fig:rhomb}}). So there is one solid, with volume $\sqrt{32}=\boxed{4\sqrt2}$. It is the class with three $60^\circ$ angles at a vertex, six times the regular tetrahedron of edge $2$, which has volume $\tfrac{2\sqrt2}3$.

{{fig:rhomb}}`
    },
    "p-howmany": {
      kind: "practice",
      answer: "11",
      problem: String.raw`A rhombus has diagonals of lengths $10$ and $n$, where $n$ is a positive integer different from $10$. For how many $n$ are there two noncongruent parallelepipeds all of whose faces are congruent to this rhombus?`,
      solution: String.raw`By {{ref:rhombic}}, with diagonals $p<q$ the solid with sign product $+1$ always exists, and the second one exists exactly when $q^2<3p^2$. When both exist their volumes differ, so they are not congruent. The number $n$ can be the longer or the shorter diagonal.
- If $n>10$, then $p=10$ and $q=n$: $n^2<300$, so $n=11,\ldots,17$, which is $7$ values.
- If $n<10$, then $p=n$ and $q=10$: $3n^2>100$, so $n\ge6$ and $n=6,7,8,9$, which is $4$ values.

The total is $11$. (To see that the volumes differ, take squares: $V_+^2=(a-c)^2(a+2c)=a^3-3ac^2+2c^3$ and $V_-^2=(a+c)^2(a-2c)=a^3-3ac^2-2c^3$.)`
    },
    "p-ambig": {
      kind: "practice",
      problem: String.raw`Find all possible volumes of a parallelepiped each of whose faces is a rhombus with diagonals $2$ and $4$.`,
      answer: "2sqrt(11)",
      solution: String.raw`Here $p^2=4$ and $q^2=16$, so $a=5$ and $c=3$. By {{ref:rhombic}}, the class with sign product $+1$ has $\det G=(5-3)^2(5+6)=44$, and the class with product $-1$ has $\det G=(5+3)^2(5-6)=-64<0$, so it does not exist: $q^2=16>12=3p^2$ ({{ref:fig:ambig}}). There is exactly one solid, with volume $\sqrt{44}=\boxed{2\sqrt{11}}$.

The unsigned data looked like {{ref:e-aime23}}, which has two solids. Each sign class must be tested; here one of them is impossible.

{{fig:ambig}}`
    },
    "r-amc22": {
      kind: "practice",
      slug: "2022-amc-12a-12",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`Take edge $1$. $MC$ and $MD$ are medians of equilateral faces, of length $\tfrac{\sqrt3}2$, and $CD=1$ ({{ref:fig:amc22}}). By the law of cosines,
$$\cos\angle CMD=\frac{\frac34+\frac34-1}{2\cdot\frac34}=\frac13,$$
choice $\boxed{\text{(B)}}$. Both medians are perpendicular to $AB$, so $\angle CMD$ is the dihedral angle of the regular tetrahedron.

{{fig:amc22}}`
    },
    "r-aime00": {
      kind: "practice",
      slug: "2000-aime-ii-12",
      answer: "118",
      solution: String.raw`The foot $F$ of the perpendicular from $O$ to the plane $ABC$ has $FA^2=OA^2-OF^2$, and likewise for $B$ and $C$, so $F$ is equidistant from the three points: it is the circumcenter of $ABC$ ({{ref:fig:aime00}}). The $13$-$14$-$15$ triangle has area $84$ and circumradius $\tfrac{13\cdot14\cdot15}{4\cdot84}=\tfrac{65}8$. So
$$\begin{aligned}OF^2&=400-\frac{4{,}225}{64}=\frac{21{,}375}{64},\\OF&=\frac{15\sqrt{95}}8,\end{aligned}$$
and $m+n+k=15+95+8=\boxed{118}$.

{{fig:aime00}}`
    },
    "r-ahsme93": {
      kind: "practice",
      slug: "1993-ahsme-29",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`With box edges $x$, $y$, $z$ the face diagonals have squares $x^2+y^2$, $y^2+z^2$ and $z^2+x^2$, and any two of these add to more than the third: $(x^2+y^2)+(y^2+z^2)-(z^2+x^2)=2y^2>0$ ({{ref:fig:ahsme93}}). So the three diagonals form an acute triangle. In $\{4,5,7\}$, $16+25<49$, so it cannot occur, choice $\boxed{\text{(B)}}$.

Conversely, the other four sets are acute ($4,5,6$; $4,6,7$; $5,6,7$; $5,7,8$ all have the two smaller squares adding to more than the largest), and by {{ref:box}} each is the set of face diagonals of a box: the diagonals of three faces at a corner are the sides of a face of the tetrahedron inscribed in the box.

{{fig:ahsme93}}`
    },
    "r-amc12b": {
      kind: "practice",
      slug: "2012-amc-10b-23",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`Put the cube at $[0,1]^3$, with the two vertices of the bottom face at $(1,0,0)$ and $(0,1,0)$. The top vertices not adjacent to either are $(0,0,1)$ and $(1,1,1)$, and either choice cuts off a corner tetrahedron with three unit legs; take $(0,0,1)$, so the cut is the plane $x+y+z=1$ and the discarded corner is at the origin ({{ref:fig:amc12b}}). The remaining solid rests on the triangle, and its height is the distance from the plane to its farthest vertex $(1,1,1)$:
$$\frac{3-1}{\sqrt3}=\frac{2\sqrt3}3,$$
choice $\boxed{\text{(D)}}$.

{{fig:amc12b}}`
    },
    "r-pumac17": {
      kind: "practice",
      slug: "2017-pumac-division-a-geometry-3",
      answer: "323",
      solution: String.raw`Put the base in $z=0$ with $A=(6,0,0)$, $C=(-3,3\sqrt3,0)$, $E=(-3,-3\sqrt3,0)$. The triangle $ACE$ is equilateral with side $6\sqrt3$, so $C$ is at distance $9$ from the line $AE$, and the plane through $A$, $E$ and $C'$ rises $5$ over the horizontal distance $9$.

__The section.__ Over the side of $AE$ that contains $B$, $C$, $D$, the plane's height is $\tfrac59$ times the distance to $AE$. That distance is $6$ at $B$ and at $D$ and $9$ at $C$, so the height stays within $[0,5]$, reaching $5$ only at $C'$. On the other side the plane is below the base. So the section is the pentagon with vertices $A$, $E$ and the points above $B$, $C$, $D$, and its projection is the pentagon $ABCDE$: the hexagon of area $54\sqrt3$ minus the triangle $EFA$, of area $\tfrac12\cdot36\sin120^\circ=9\sqrt3$, leaving $45\sqrt3$ ({{ref:fig:pumac17}}).

__The tilt.__ The plane makes the angle $\gamma$ with the base where $\tan\gamma=\tfrac59$, so $\cos\gamma=\tfrac9{\sqrt{106}}$, and
$$\text{area}=\frac{45\sqrt3}{\cos\gamma}=5\sqrt3\sqrt{106}=5\sqrt{318}.$$
Since $318=2\cdot3\cdot53$, $m+n=5+318=\boxed{323}$.

{{fig:pumac17}}`
    },
    "r-amc16": {
      kind: "practice",
      slug: "2016-amc-12b-23",
      prompt: "Enter the letter of your choice.",
      answer: "A",
      solution: String.raw`The two solids are octahedra centered at $(0,0,0)$ and $(0,0,1)$. A common point needs $|z|\le1$ and $|z-1|\le1$, so $0\le z\le1$, and there the conditions are $|x|+|y|\le1-z$ and $|x|+|y|\le z$. So the section at height $z$ is the square $|x|+|y|\le\min(z,1-z)$ ({{ref:fig:amc16}}). The region is two square pyramids with apexes at $(0,0,0)$ and $(0,0,1)$ and the common base $|x|+|y|\le\tfrac12$ at $z=\tfrac12$, a square of area $\tfrac12$. The volume is
$$2\cdot\tfrac13\cdot\tfrac12\cdot\tfrac12=\tfrac16,$$
choice $\boxed{\text{(A)}}$.

{{fig:amc16}}`
    },
    "r-aime99": {
      kind: "practice",
      slug: "1999-aime-15",
      answer: "408",
      solution: String.raw`__The pyramid.__ The sides of the triangle are $34$, $30$ and $\sqrt{832}$, and the midpoint triangle has half of them: $17$, $15$, $\sqrt{208}$. The three corner triangles are congruent to it, and when they fold up, each vertex of the paper triangle goes to the apex. Every face of the pyramid is congruent to the midpoint triangle, and opposite edges are equal ({{ref:fig:aime99}}).

__The box.__ The midpoint triangle is acute ($225+208>289$), so {{ref:box}} applies with $a^2=289$, $b^2=225$, $c^2=208$:
$$\begin{aligned}\tfrac12(225+208-289)&=72,\\\tfrac12(289+208-225)&=136,\\\tfrac12(289+225-208)&=153.\end{aligned}$$
The box has volume $\sqrt{72\cdot136\cdot153}=\sqrt{1{,}498{,}176}=1{,}224$, and the pyramid has volume $\tfrac{1{,}224}3=\boxed{408}$.

{{fig:aime99}}`
    },
    "r-pumac23": {
      kind: "practice",
      slug: "2023-pumac-division-a-geometry-3",
      answer: "80",
      solution: String.raw`As in {{ref:r-aime99}}, the folded tetrahedron has four faces congruent to the midpoint triangle $DEF$, with sides $\tfrac{13}2$, $7$, $\tfrac{15}2$, and opposite edges equal ({{ref:fig:pumac23}}). The triangle is acute, since $13^2+14^2>15^2$. By {{ref:box}}, with $a^2=\tfrac{169}4$, $b^2=49$, $c^2=\tfrac{225}4$, the squared box edges are
$$\tfrac12\left(49+\tfrac{225}4-\tfrac{169}4\right)=\tfrac{63}2,\quad\tfrac{99}4,\quad\tfrac{35}2.$$
The box has volume $\sqrt{\tfrac{63\cdot99\cdot35}{16}}=\tfrac{\sqrt{81\cdot49\cdot55}}4=\tfrac{63\sqrt{55}}4$, and the tetrahedron $\tfrac{21\sqrt{55}}4$. So $p+q+r=21+55+4=\boxed{80}$.

{{fig:pumac23}}`
    },
    "r-lehigh11": {
      kind: "practice",
      slug: "2011-lehigh-math-contest-36",
      answer: "1+sqrt(6)/2",
      solution: String.raw`The centers form a regular tetrahedron of edge $2$, whose circumradius is $\tfrac{\sqrt6}4\cdot2=\tfrac{\sqrt6}2$.

__The bound.__ A sphere of radius $R$ about $X$ contains a unit ball about $P$ only if $XP\le R-1$. So the center $X$ is within $R-1$ of all four centers, and $R-1$ is at least the radius of the smallest sphere containing the four centers. With $O$ the common center and $R_0=\tfrac{\sqrt6}2$, the weighted-center identity (G3.10.1) gives $XP_1^2+\dots+XP_4^2=4R_0^2+4\,XO^2\ge4R_0^2$ for the four centers $P_i$, so one of them is at least $R_0$ from $X$. So $R\ge1+\tfrac{\sqrt6}2$.

__The witness.__ The sphere of radius $1+\tfrac{\sqrt6}2$ about the common center contains each ball, whose farthest point is $\tfrac{\sqrt6}2+1$ away ({{ref:fig:lehigh11}}). The answer is $\boxed{1+\tfrac{\sqrt6}2}$.

{{fig:lehigh11}}`
    },
    "r-ahsme90": {
      kind: "practice",
      slug: "1990-ahsme-25",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`Put the cube at $[0,1]^3$. A corner sphere touches the three faces at the origin, so its center is $(r,r,r)$, on the space diagonal. Its distance from the center $\left(\tfrac12,\tfrac12,\tfrac12\right)$ is $\sqrt3\left(\tfrac12-r\right)$, and tangency to the central sphere makes it $2r$ ({{ref:fig:ahsme90}}):
$$\begin{aligned}&\sqrt3\left(\tfrac12-r\right)=2r,\\&r=\frac{\sqrt3}{2\left(2+\sqrt3\right)}=\frac{2\sqrt3-3}2,\end{aligned}$$
choice $\boxed{\text{(B)}}$. The central sphere, of the same radius $r\approx0.23$, stays inside the cube.

{{fig:ahsme90}}`
    },
    "r-amc05": {
      kind: "practice",
      slug: "2005-amc-12a-22",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`The box has $a+b+c=\tfrac{112}4=28$ and $ab+bc+ca=\tfrac{384}2=192$. A box inscribed in a sphere has its vertices on the sphere, so its space diagonal is a diameter ({{ref:fig:amc05}}):
$$(2r)^2=a^2+b^2+c^2=28^2-2\cdot192=400.$$
So $r=10$, choice $\boxed{\text{(B)}}$. Such a box exists: $c=4$ with $a,b=12\pm\sqrt{48}$.

{{fig:amc05}}`
    },
    "r-hmmt04": {
      kind: "practice",
      slug: "2004-hmmt-february-geometry-9",
      answer: "1/2",
      hints: [String.raw`A regular tetrahedron sits on alternate corners of a cube. Which four inequalities describe it, and which describe its reflection?`],
      solution: String.raw`Put the tetrahedron at the alternate corners $(1,1,1)$, $(1,-1,-1)$, $(-1,1,-1)$, $(-1,-1,1)$ of the cube $[-1,1]^3$. Its faces are $x+y+z=-1$ and the three planes $x-y-z=-1$, $-x+y-z=-1$, $-x-y+z=-1$, so it is the set where
$$\begin{aligned}x+y+z&\ge-1,&x-y-z&\ge-1,\\-x+y-z&\ge-1,&-x-y+z&\ge-1.\end{aligned}$$
The reflection through the center negates each expression, so the intersection is the set where all eight $\pm x\pm y\pm z$ are at most $1$: the octahedron $|x|+|y|+|z|\le1$, whose vertices $(\pm1,0,0)$, $(0,\pm1,0)$, $(0,0,\pm1)$ are the midpoints of the edges of the tetrahedron ({{ref:fig:hmmt04}}).

The octahedron has volume $\tfrac43$, and the tetrahedron is the cube minus four corners, $8-4\cdot\tfrac86=\tfrac83$. The ratio is $\tfrac12$, so the intersection has volume $\boxed{\tfrac12}$. Equivalently, the reflection cuts off four corner tetrahedra of half the edge, each $\tfrac18$ of the whole.

{{fig:hmmt04}}`
    },
    "r-amc12": {
      kind: "practice",
      slug: "2012-amc-12b-19",
      prompt: "Enter the letter of your choice.",
      answer: "A",
      solution: String.raw`Put $P_1$ at the origin with $P_2$, $P_3$, $P_4$ on the axes, so $P_1'=(1,1,1)$ and $P_2'=(0,1,1)$, and so on. By symmetry the vertices are $(t,0,0)$, $(0,t,0)$, $(0,0,t)$ and $(1-t,1,1)$, $(1,1-t,1)$, $(1,1,1-t)$ for one $t$. The first three form an equilateral triangle of side $t\sqrt2$, a face of the octahedron. In a regular octahedron each vertex is joined to all but the opposite one, so $(t,0,0)$ is joined to $(1,1-t,1)$ ({{ref:fig:amc12}}):
$$(1-t)^2+(1-t)^2+1=2t^2,$$
which gives $3-4t=0$, $t=\tfrac34$. The side is $\tfrac{3\sqrt2}4$, choice $\boxed{\text{(A)}}$.

__Check.__ The opposite pair $(t,0,0)$ and $\left(1-t,1,1\right)$ is $\sqrt{\tfrac14+2}=\tfrac32$ apart, which is $\sqrt2$ times the side, as in a regular octahedron.

{{fig:amc12}}`
    },
    "r-aime12": {
      kind: "practice",
      slug: "2012-aime-ii-5",
      answer: "750",
      solution: String.raw`Each point of the star is a triangle with base $15$, a side of $S'$, and apex at the midpoint of a side of $S$, at distance $20-\tfrac{15}2=\tfrac{25}2$ from that base. Folded up, these four isosceles triangles meet at the apex of a regular pyramid on $S'$ with slant height $\tfrac{25}2$ ({{ref:fig:aime12}}). The apex is above the center, at distance $\tfrac{15}2$ from each side, so the height is $\sqrt{\left(\tfrac{25}2\right)^2-\left(\tfrac{15}2\right)^2}=10$ and the volume is $\tfrac13\cdot225\cdot10=\boxed{750}$.

{{fig:aime12}}`
    },
    "h-smt13": {
      kind: "practice",
      slug: "2013-smt-geometry-9",
      answer: "sqrt(35)/72",
      hints: [String.raw`Let $M$ and $N$ be the midpoints of $AB$ and $CD$. In which plane do $A$, $B$, $I_A$ and $I_B$ lie, and where in it do the two lines meet?`],
      solution: String.raw`__The symmetry.__ Let $M$, $N$ be the midpoints of $AB$, $CD$. The reflection in the plane $ABN$ swaps $C$ and $D$ and fixes $A$ and $B$. The face $BCD$ is isosceles with $BC=BD$, so its incenter $I_A$ is on its median $BN$, and likewise $I_B$ is on $AN$. So the lines $AI_A$ and $BI_B$ lie in the plane $ABN$, and the reflection in the plane through $CD$ and $M$, which swaps $A$ and $B$, swaps the two lines, so they meet on $MN$. Similarly $Y$ is on $MN$.

__Lengths.__ $BN^2=25-\tfrac{49}4=\tfrac{51}4$, and $MN^2=BN^2-4=\tfrac{35}4$, so $MN=n=\tfrac{\sqrt{35}}2$; also $MC^2=25-4=21$.

__The point $X$.__ The triangle $BCD$ has area $\tfrac12\cdot7\cdot\tfrac{\sqrt{51}}2$ and semiperimeter $\tfrac{17}2$, so its inradius is $NI_A=\tfrac{7\sqrt{51}}{34}$, which is $\tfrac7{17}$ of $NB$. In the plane $ABN$ take $M=(0,0)$, $A=(-2,0)$, $B=(2,0)$, $N=(0,n)$. Then $I_A=N+\tfrac7{17}(B-N)=\left(\tfrac{14}{17},\tfrac{10n}{17}\right)$, and the line from $A$ through $I_A$ meets $x=0$ at $s=\tfrac{17}{24}$ of the way, at height $MX=\tfrac{10n}{17}\cdot\tfrac{17}{24}=\tfrac{5n}{12}$ ({{ref:fig:smt13}}).

__The point $Y$.__ The triangle $ABD$ has area $\tfrac12\cdot4\cdot\sqrt{21}$ and semiperimeter $7$, so $MI_C=\tfrac{2\sqrt{21}}7$, which is $\tfrac27$ of $MD$. In the plane $CDM$ take $N=(0,0)$, $C=\left(-\tfrac72,0\right)$, $D=\left(\tfrac72,0\right)$, $M=(0,n)$. Then $I_C=M+\tfrac27(D-M)=\left(1,\tfrac{5n}7\right)$, and the line from $C$ meets $x=0$ at $s=\tfrac79$, at height $NY=\tfrac{5n}9$, so $MY=\tfrac{4n}9$.

__The distance.__ Both points are on $MN$, so
$$XY=\left|\tfrac5{12}-\tfrac49\right|n=\frac n{36}=\boxed{\frac{\sqrt{35}}{72}}.$$

{{fig:smt13}}`
    },
    "h-bmt23": {
      kind: "practice",
      slug: "2023-bmt-geometry-7",
      answer: "3sqrt(11)/11",
      hints: [String.raw`Which is possible: an equilateral face of side $2$ with the other edges $4$, or an equilateral face of side $4$ with the other edges $2$?`],
      solution: String.raw`__The tetrahedron.__ The equilateral face has three equal edges. If they are the three $4$s, the edges $2$ join the fourth vertex to the corners of a triangle of side $4$, whose circumradius $\tfrac4{\sqrt3}>2$: by {{ref:exists}} there is no such solid (the Gram determinant is negative). So the base is equilateral of side $2$ and the lateral edges are $4$.

__Tangent lengths.__ The two tangent segments from a vertex to a sphere are equal, so if a sphere touches all six edges, each vertex $V$ has a tangent length $t_V$ with each edge equal to the sum of its two ends' lengths. The base gives $t_A=t_B=t_C=1$, and $t_D+1=4$ gives $t_D=3$. With center $O$ and radius $r$, $OA^2=r^2+1$ and $OD^2=r^2+9$.

__The center.__ By symmetry $O$ is on the axis through the base center $G$, at height $z$. The base has circumradius $\tfrac2{\sqrt3}$ and the apex has height $H=\sqrt{16-\tfrac43}=\sqrt{\tfrac{44}3}$. So
$$\tfrac43+z^2=r^2+1,\qquad(H-z)^2=r^2+9.$$
Subtracting, $2Hz=H^2-\tfrac{28}3=\tfrac{16}3$, so $z^2=\tfrac{64}{9H^2}=\tfrac{16}{33}$ and
$$r^2=\tfrac13+\tfrac{16}{33}=\tfrac9{11},\qquad r=\boxed{\frac{3\sqrt{11}}{11}}$$
({{ref:fig:bmt23}}).

__The sphere touches.__ On each edge, the point at the computed tangent length from either end is the foot of the perpendicular from $O$: for $AD$, the foot $F$ has $AF^2-DF^2=OA^2-OD^2=-8$ and $AF+DF=4$, so $AF=1$. So $O$ is at distance $r$ from each edge, at a point inside it.

{{fig:bmt23}}`
    },
    "h-aime15": {
      kind: "practice",
      slug: "2015-aime-ii-9",
      answer: "384",
      hints: [String.raw`Where does the cube rest on the rim of the barrel, and what shape do the points of contact form?`],
      solution: String.raw`The cube hangs from the rim with its lowest vertex $V$ in the barrel. By symmetry about the vertical diagonal, the rim meets the three edges at $V$ at the same distance $\ell$ from $V$, and these three points form an equilateral triangle inscribed in the rim, of side $4\sqrt3$. The edges at $V$ are mutually perpendicular, so the triangle has side $\ell\sqrt2$, and $\ell=2\sqrt6$ ({{ref:fig:aime15}}).

The plane of the rim is horizontal, and it cuts off the corner at $V$: the tetrahedron with three perpendicular legs $2\sqrt6$, which lies inside the barrel since its widest section is the triangle at the rim. It is the submerged part, and the displaced volume is
$$v=\frac{\left(2\sqrt6\right)^3}6=8\sqrt6.$$
The corner reaches $\tfrac{\ell}{\sqrt3}=2\sqrt2<10$ below the rim, and $\ell<8$, so the contact points are on the edges. So $v^2=\boxed{384}$.

{{fig:aime15}}`
    },
    "h-aime20": {
      kind: "practice",
      slug: "2020-aime-ii-7",
      answer: "298",
      hints: [String.raw`Each cone lies between the two planes tangent to it along the generators in the plane of the axes. Can the four inequalities be combined so that the center of the sphere drops out?`],
      solution: String.raw`Put the axes along the $x$- and $y$-axes, meeting at the origin. The first cone has its apex at $(5,0,0)$ and its base in the plane $x=-3$, with radius $3$; the second is the same along $y$.

__The bound.__ The plane tangent to the first cone along the generator through $(-3,3,0)$ contains that generator and the vertical direction: it is $3x+8y=15$, with the cone on the side $3x+8y\le15$. So the first cone lies in $3x\pm8y\le15$ and the second in $\pm8x+3y\le15$. A ball of radius $r$ with center $(a,b,c)$ inside both cones satisfies
$$\begin{aligned}3a\pm8b&\le15-r\sqrt{73},\\\pm8a+3b&\le15-r\sqrt{73}.\end{aligned}$$
The weights $0$, $48$, $55$, $73$ on $3x+8y$, $3x-8y$, $8x+3y$, $-8x+3y$ make the left sides cancel: $48(3,-8)+55(8,3)+73(-8,3)=(0,0)$. Adding with these weights, $0\le176\left(15-r\sqrt{73}\right)$, so $r\le\tfrac{15}{\sqrt{73}}$ wherever the ball is.

__The witness.__ The ball of radius $\tfrac{15}{\sqrt{73}}$ about the origin works: the origin is on both axes, at distance $3$ from both bases and at distance $\tfrac{15}{\sqrt{73}}\approx1.76$ from every generator, the distance from $(0,0)$ to the line $3x+8y=15$ ({{ref:fig:aime20}}). So $r^2=\tfrac{225}{73}$ and $m+n=\boxed{298}$.

{{fig:aime20}}`
    },
    "h-cmimc20": {
      kind: "practice",
      slug: "2020-cmimc-geometry-10",
      answer: "sqrt(4+sqrt(3))",
      hints: [String.raw`A tetrahedron with four congruent faces sits in a box. What do the volume, the face area and the side $3$ say about the squared edges of the box?`],
      solution: String.raw`__The box.__ Four congruent faces mean equal opposite edges, and the face is acute, so by {{ref:box}} the tetrahedron sits in a box with squared edges $X$, $Y$, $Z$; the sides of the face have squares $X+Y$, $Y+Z$, $Z+X$. The volume is $\tfrac13\sqrt{XYZ}=4$, so $XYZ=144$. Each face has area $6$, and by the cross product of {{ref:e-aime24}}, $\tfrac14(XY+YZ+ZX)=36$. Let the side $3$ be the one with $X+Y=9$.

__Solving.__ With $P=XY$, $Z=\tfrac{144}P$, and $XY+Z(X+Y)=144$ becomes
$$P+\frac{1{,}296}P=144,\qquad P^2-144P+1{,}296=0,$$
so $P=72\pm36\sqrt3$. Real $X$, $Y$ with sum $9$ need $P\le\tfrac{81}4$, which rules out the plus sign. So $P=72-36\sqrt3$ and $Z=\tfrac{144}P=\tfrac4{2-\sqrt3}=8+4\sqrt3$.

__The circumradius.__ For the face $\mathcal T$, $R=\tfrac{abc}{4K}=\tfrac{abc}{24}$, and
$$\begin{aligned}(Y+Z)(Z+X)&=Z^2+9Z+P\\&=256+64\sqrt3,\end{aligned}$$
so $(abc)^2=9\left(256+64\sqrt3\right)=576\left(4+\sqrt3\right)$ and $R=\sqrt{4+\sqrt3}$. The data force this value, so the largest possible circumradius is $\boxed{\sqrt{4+\sqrt3}}$ ({{ref:fig:cmimc20}}).

{{fig:cmimc20}}`
    },
    "h-aime02": {
      kind: "practice",
      slug: "2002-aime-i-15",
      answer: "163",
      hints: [String.raw`With the square in the plane $z=0$, where can $E$ be, given its distance to the face and its distances to $C$ and $D$?`, String.raw`The face $ADEG$ is a plane through the line $AD$. Which plane, and where on it can $G$ be, given the trapezoid?`],
      solution: String.raw`__The point $E$.__ Put $A=(0,0,0)$, $B=(12,0,0)$, $C=(12,12,0)$, $D=(0,12,0)$. $CE=DE$ puts $E$ above the line $x=6$, and the distance from $E$ to the face $ABCD$ is $12$, so $E=(6,e,12)$ with its foot $(6,e,0)$ in the square, for the distance to the face to be the height. Then $CE^2=36+(12-e)^2+144=196$ gives $e=8$; the other root $e=16$ puts the foot outside the square.

__The point $G$.__ The plane $ADE$ contains the $y$-direction and $E$, so it is $z=2x$; the plane $BCE$ is $z=24-2x$. In the trapezoid, $GF$ is parallel to $AB$ with $GF=6$ and $AG=BF$, so $G=(3,g,h)$ and $F=(9,g,h)$. $G$ is in $z=2x$, so $h=6$, and $F$ is then in $z=24-2x$ as it must be. Finally $AG^2=9+g^2+36=64$ gives $g^2=19$ ({{ref:fig:aime02}}).

__The distance.__ With $g^2=19$,
$$\begin{aligned}EG^2&=(6-3)^2+(8-g)^2+(12-6)^2\\&=45+64-16g+19=128-16g.\end{aligned}$$
The form $p-q\sqrt r$ with $q>0$ needs $g=\sqrt{19}$, so $EG^2=128-16\sqrt{19}$ and $p+q+r=128+16+19=\boxed{163}$.

With $g=\sqrt{19}$ the points $F$ and $G$ lie on the inner side of the plane $ABE$, so the faces $ABFG$ and $EFG$ form a dent and the solid is not convex; the face $ADEG$ has a reflex angle at $G$. The problem does not ask for a convex polyhedron, and the stated form picks this one.

{{fig:aime02}}`
    },
    "h-aime23": {
      kind: "practice",
      slug: "2023-aime-ii-14",
      answer: "751",
      hints: [String.raw`$B$, $C$, $D$ are $A$ plus sums of the three edges at $A$. What are the heights of the three edges, and what is the edge of the cube?`, String.raw`Which part of the cube is above height $7$? Is it a whole corner tetrahedron?`],
      solution: String.raw`__The edges.__ Let $\mathbf e_1$, $\mathbf e_2$, $\mathbf e_3$ be the edges at $A$, with $B=A+\mathbf e_1$. Then $AC$ is a face diagonal not containing $\mathbf e_1$, so $C=A+\mathbf e_2+\mathbf e_3$ and $D=C+\mathbf e_1$. Let $h_i$ be the height gained along $\mathbf e_i$. Then $h_1=2$, $h_2+h_3=8$, and $D$ at $10$ checks. The plane $ABDC$ is vertical, so the vertical direction is a combination of $\mathbf e_1$ and $\mathbf e_2+\mathbf e_3$, and it has equal components on $\mathbf e_2$ and $\mathbf e_3$: $h_2=h_3=4$. The vertical unit vector has components $\tfrac{h_i}s$ on the unit edges, so $h_1^2+h_2^2+h_3^2=s^2$, and $s^2=4+16+16=36$: the cube has edge $6$.

__The water.__ A point $A+x\mathbf e_1+y\mathbf e_2+z\mathbf e_3$ with $0\le x,y,z\le1$ is at height $2x+4y+4z$. The air is where $2x+4y+4z>7$; with $x'=1-x$, $y'=1-y$, $z'=1-z$ this is $2x'+4y'+4z'<3$, a corner at $D$ ({{ref:fig:aime23b}}). That corner has legs $\tfrac32$, $\tfrac34$, $\tfrac34$ in these coordinates, and the leg $\tfrac32$ pokes out of the cube, past $x'=1$; the part outside is the smaller corner $2(x'-1)+4y'+4z'<1$, with legs $\tfrac12$, $\tfrac14$, $\tfrac14$. So the air fills
$$\frac{\frac32\cdot\frac34\cdot\frac34}6-\frac{\frac12\cdot\frac14\cdot\frac14}6=\frac9{64}-\frac1{192}=\frac{13}{96}$$
of the cube. The water is $216\cdot\tfrac{83}{96}=\tfrac{747}4$ cubic meters, and $m+n=\boxed{751}$.

{{fig:aime23b}}`
    },
  },
  review: { title: "Review Problems", items: ["r-amc22", "r-aime00", "r-ahsme93", "r-amc12b", "r-pumac17", "r-amc16", "r-aime99", "r-pumac23", "r-lehigh11", "r-ahsme90", "r-amc05", "r-hmmt04", "r-amc12", "r-aime12"] },
  challenge: { title: "Challenge Problems", items: ["h-smt13", "h-bmt23", "h-aime20", "h-aime15", "h-cmimc20", "h-aime02", "h-aime23"] },
  marks: { hard: ["p-box", "p-wedge", "r-aime99", "h-cmimc20", "h-aime02"], veryHard: ["h-aime23"] }
};
