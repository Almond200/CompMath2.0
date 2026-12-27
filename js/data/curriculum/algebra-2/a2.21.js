// New curriculum, Algebra II, Chapter A2.21: Matrices, Linear Systems and Linear Transformations (algebra-2/A2.21).
// Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/A2.21.md (batch plan:
// curriculum/batches/B12-trigonometry-ii-complex-matrices.md). Markup as in geometry-2/g2.02.js; proof problems have `proof: true`.
// Every number is checked by tools/curriculum/verify/a2_21.py; the figures by figures/a2_21.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-2/A2.21"] = {
  title: "Matrices, Linear Systems and Linear Transformations",
  opening: {
    body: String.raw`Section A2.16.5 turned the point $(x,y)$ through an angle $\theta$ about the origin with the rule
$$(x,y)\mapsto(x\cos\theta-y\sin\theta,\;x\sin\theta+y\cos\theta),$$
and Section A2.10.4 moved the pair of terms $(a_n,a_{n-1})$ of a recurrence $a_{n+1}=pa_n+qa_{n-1}$ one step forward to $(pa_n+qa_{n-1},\,a_n)$. Both rules send $(x,y)$ to two expressions $ax+by$ and $cx+dy$, with no constant terms. Apply such a rule twice:

{{item:open-first}}

The rule applied twice is again a rule of the same kind, and its four coefficients come from the four we started with. This chapter records such a rule by its four coefficients, arranged in a square called a matrix, and finds the coefficients of a combined rule by multiplying matrices. Section A2.21.1 defines matrices and their product. Section A2.21.2 shows that one number, the determinant, measures how a rule changes areas. Section A2.21.3 undoes a rule and solves systems of two equations. Section A2.21.4 writes rotations and reflections as matrices and composes them. Section A2.21.5 takes powers, for recurrences and for counting walks in a graph. Section A2.21.6 (optional) solves larger systems by elimination, and Section A2.21.7 computes $3\times3$ determinants.

### What you need

- Functions, composite functions and inverse functions (A2.1.5–A2.1.6, A2.8).
- Linear systems in two and three unknowns (A1.2.3, A1.2.6).
- Vectors and the determinant of two vectors as a signed area (G2.13.1, G2.13.4); in Section A2.21.7, the cross product and the volume of a parallelepiped (G2.14.2).
- The addition formulas and the rotation formula (A2.16.4–A2.16.5), and the double-angle formulas (A2.17.1).
- Second-order linear recurrences (A2.10.4), and multiplication of complex numbers in polar form (A2.20.2).`
  },
  sections: {
    "A2.21.1": {
      body: String.raw`In the text we write a vector as $(x,y)$. When a matrix acts on it we write it as a column, $\begin{pmatrix}x\\y\end{pmatrix}$, and $\mathbf e_1=(1,0)$ and $\mathbf e_2=(0,1)$ are the two unit vectors along the axes.

:::definition def-matrix | Matrices and linear maps | matrix; entry of a matrix; linear map
A $2\times2$ __matrix__ is an array $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ of four numbers, its __entries__. It acts on a vector by
$$A\begin{pmatrix}x\\y\end{pmatrix}=\begin{pmatrix}ax+by\\cx+dy\end{pmatrix}.$$
A map $T$ of the plane is __linear__ when $T(\mathbf u+\mathbf v)=T(\mathbf u)+T(\mathbf v)$ and $T(k\mathbf v)=kT(\mathbf v)$ for all vectors $\mathbf u$, $\mathbf v$ and every number $k$.
:::

Each entry of $A\mathbf v$ is a row of $A$ times $\mathbf v$: the first row $(a,b)$ gives $ax+by$, the second $cx+dy$. The rule in {{ref:open-first}} is $\mathbf v\mapsto\begin{pmatrix}2&1\\1&1\end{pmatrix}\mathbf v$, and the turn through $\theta$ is $\mathbf v\mapsto\begin{pmatrix}\cos\theta&-\sin\theta\\ \sin\theta&\cos\theta\end{pmatrix}\mathbf v$.

:::theorem thm-columns | Linear maps are matrices | ; linear map, matrix of
A map $T$ of the plane is linear exactly when $T(\mathbf v)=A\mathbf v$ for some matrix $A$. The columns of $A$ are then $T(\mathbf e_1)$ and $T(\mathbf e_2)$.
:::

__Proof.__ If $T(\mathbf v)=A\mathbf v$, then each entry of $A(\mathbf u+\mathbf v)$ is a row of $A$ times $\mathbf u+\mathbf v$, which is the row times $\mathbf u$ plus the row times $\mathbf v$; so $A(\mathbf u+\mathbf v)=A\mathbf u+A\mathbf v$, and in the same way $A(k\mathbf v)=kA\mathbf v$. Conversely, let $T$ be linear, with $T(\mathbf e_1)=(a,c)$ and $T(\mathbf e_2)=(b,d)$. Every vector is $(x,y)=x\mathbf e_1+y\mathbf e_2$, so
$$\begin{aligned}T(x,y)&=xT(\mathbf e_1)+yT(\mathbf e_2)\\&=(ax+by,\;cx+dy),\end{aligned}$$
which is $A\mathbf v$ for the matrix $A$ with columns $(a,c)$ and $(b,d)$. $\square$

So a linear map is known as soon as we know where it sends $\mathbf e_1$ and $\mathbf e_2$. It sends $\mathbf 0$ to $\mathbf 0$, since $T(\mathbf 0)=T(0\cdot\mathbf 0)=0\cdot T(\mathbf 0)$, and it sends the grid of unit squares to a grid of equal parallelograms spanned by its two columns ({{ref:fig:basis}}).

{{fig:basis}}

{{item:c-images}}

{{item:ex-images}}

### The product of two matrices

Apply a matrix $B$ and then a matrix $A$. The combined map $\mathbf v\mapsto A(B\mathbf v)$ is linear, because each step is, so by {{ref:thm-columns}} it has a matrix, and its columns are the images of $\mathbf e_1$ and $\mathbf e_2$: $A$ times the first column of $B$, and $A$ times the second.

:::definition def-product | The product of two matrices | ; product of matrices; identity matrix; power of a matrix
The __product__ $AB$ is the matrix of the map $\mathbf v\mapsto A(B\mathbf v)$: first $B$, then $A$. Its columns are $A$ times the columns of $B$, so the entry in row $i$ and column $j$ of $AB$ is row $i$ of $A$ times column $j$ of $B$:
$$\begin{pmatrix}a&b\\c&d\end{pmatrix}\begin{pmatrix}p&q\\r&s\end{pmatrix}=\begin{pmatrix}ap+br&aq+bs\\cp+dr&cq+ds\end{pmatrix}.$$
The __identity__ $I=\begin{pmatrix}1&0\\0&1\end{pmatrix}$ is the matrix of the map that moves nothing. $A^n$ is $A$ applied $n$ times, and $A^0=I$.
:::

For the opening's matrix,
$$\begin{pmatrix}2&1\\1&1\end{pmatrix}^2=\begin{pmatrix}4+1&2+1\\2+1&1+1\end{pmatrix}=\begin{pmatrix}5&3\\3&2\end{pmatrix},$$
the rule $(x,y)\mapsto(5x+3y,\,3x+2y)$ found in {{ref:open-first}}. Matrices of the same size are added entry by entry, and $kA$ multiplies every entry by $k$.

:::theorem thm-rules | Rules for products | ; product of matrices, rules
For $2\times2$ matrices: $(AB)C=A(BC)$; $A(B+C)=AB+AC$ and $(A+B)C=AC+BC$; $AI=IA=A$; and $(kA)B=A(kB)=k(AB)$. In general $AB\ne BA$.
:::

__Proof.__ $(AB)C$ and $A(BC)$ are both the matrix of $\mathbf v\mapsto A(B(C\mathbf v))$, so they are equal by {{ref:thm-columns}}. For the first distributive law, $A\big((B+C)\mathbf v\big)=A(B\mathbf v+C\mathbf v)=AB\mathbf v+AC\mathbf v$ for every $\mathbf v$, by linearity; the second, and the rules for $I$ and $k$, are checked the same way. For the last statement one pair suffices: the shear $S=\begin{pmatrix}1&1\\0&1\end{pmatrix}$ and the quarter turn $R=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ give
$$SR=\begin{pmatrix}1&-1\\1&0\end{pmatrix},\qquad RS=\begin{pmatrix}0&-1\\1&1\end{pmatrix}. \qquad\square$$

{{ref:fig:order}} shows the two orders acting on the unit square. As with composite functions in Chapter A2.8, the order is read from right to left, and changing it usually changes the result. Some pairs do commute: every matrix commutes with $I$, with every multiple $kI$, and with its own powers.

{{fig:order}}

{{item:c-square}}

{{item:ex-comm}}

### Larger matrices

A matrix with $m$ rows and $n$ columns, an $m\times n$ matrix, acts on a column of $n$ numbers and gives a column of $m$ numbers, each entry a row times the column. The product $AB$ is defined when $A$ has as many columns as $B$ has rows, by the same row-times-column rule. A system of $m$ linear equations in $n$ unknowns is a single equation $A\mathbf x=\mathbf b$: for example,
$$\begin{gathered}2x+y-z=1,\quad x-3y+4z=0\\ \text{is}\quad\begin{pmatrix}2&1&-1\\1&-3&4\end{pmatrix}\begin{pmatrix}x\\y\\z\end{pmatrix}=\begin{pmatrix}1\\0\end{pmatrix}.\end{gathered}$$
Section A2.21.3 solves the square systems with two unknowns, and Section A2.21.6 the others.

### Practice

{{item:p-utah09}}

{{item:p-lin}}

{{item:p-recover}}

{{item:p-nilp}}`
    },
    "A2.21.2": {
      body: String.raw`By {{ref:thm-columns}}, the matrix $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ sends the unit square, with corners $\mathbf 0$, $\mathbf e_1$, $\mathbf e_1+\mathbf e_2$, $\mathbf e_2$, to the parallelogram with corners $\mathbf 0$, $(a,c)$, $(a+b,c+d)$, $(b,d)$. Section G2.13.4 computed the area of such a parallelogram.

{{refresh:G2.13.4|The vectors $(3,0)$ and $(1,2)$ span a parallelogram. What changes if you list them in reverse order?|The base is $3$ and the height is $2$, so the area stays $6$. The signed area changes from $3\cdot2-0\cdot1=6$ to $1\cdot0-2\cdot3=-6$ because the orientation reverses.}}

{{item:c-det}}

:::definition def-det | The determinant of a matrix | determinant of a matrix
The __determinant__ of $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ is $\det A=ad-bc$, the determinant of its two columns (G2.13.4). It is also written $\begin{vmatrix}a&b\\c&d\end{vmatrix}$.
:::

The image of the unit square has area $|\det A|$. Every other figure is scaled by the same factor.

:::theorem thm-area | The determinant scales area | ; determinant, area scale factor; orientation, reversed by a negative determinant
For every matrix $A$ and all vectors $\mathbf u$, $\mathbf v$,
$$\det(A\mathbf u,A\mathbf v)=\det A\cdot\det(\mathbf u,\mathbf v).$$
Hence the map $\mathbf v\mapsto A\mathbf v$ multiplies the area of every triangle and every polygon by $|\det A|$. When $\det A>0$ it keeps the direction in which the vertices of a triangle run, and when $\det A<0$ it reverses it. When $\det A=0$ it sends the whole plane into one line through $\mathbf 0$, or to $\mathbf 0$ alone.
:::

__Proof.__ Let $\mathbf u=(p,r)$ and $\mathbf v=(q,s)$. Then $A\mathbf u=(ap+br,\,cp+dr)$ and $A\mathbf v=(aq+bs,\,cq+ds)$, and
$$\begin{aligned}\det(A\mathbf u,A\mathbf v)&=(ap+br)(cq+ds)\\&\quad-(aq+bs)(cp+dr)\\&=ad(ps-qr)+bc(rq-sp)\\&=(ad-bc)(ps-qr),\end{aligned}$$
since the terms $acpq$ and $bdrs$ cancel. A triangle with vertices $P$, $Q$, $R$ goes to the triangle $AP$, $AQ$, $AR$, whose sides from $AP$ are $A(Q-P)$ and $A(R-P)$. Its signed area (G2.13.4) is $\frac12\det\big(A(Q-P),A(R-P)\big)=\det A\cdot\frac12\det(Q-P,R-P)$, which is the old signed area times $\det A$; the sign gives the direction of the vertices. A polygon is cut into triangles. If $\det A=0$, the two columns are parallel (G2.13.4), so every $A\mathbf v=x\,(a,c)+y\,(b,d)$ lies on the line through $\mathbf 0$ that contains them, or is $\mathbf 0$ if both columns are $\mathbf 0$. $\square$

A region bounded by a curve, such as a disk, is approximated from inside and outside by polygons, so its area is multiplied by $|\det A|$ as well. This is the same assumption about area that is made for the disk.

{{item:ex-ellipse}}

Composition multiplies the scale factors.

:::theorem thm-detprod | The determinant of a product | ; determinant of a product
For $2\times2$ matrices, $\det(AB)=\det A\cdot\det B$.
:::

__Proof.__ The columns of $AB$ are $A\mathbf b_1$ and $A\mathbf b_2$, where $\mathbf b_1$ and $\mathbf b_2$ are the columns of $B$. By {{ref:thm-area}}, $\det(AB)=\det(A\mathbf b_1,A\mathbf b_2)=\det A\cdot\det(\mathbf b_1,\mathbf b_2)=\det A\cdot\det B$. $\square$

So $\det(A^n)=(\det A)^n$, and $\det(AB)=\det(BA)$ even when $AB\ne BA$. One trap: $kA$ multiplies both columns by $k$, so $\det(kA)=k^2\det A$, not $k\det A$.

{{item:ex-amc09}}

### Practice

{{item:p-hmmt17}}

{{item:p-ahsme50}}

{{item:p-area}}

{{item:p-detprod}}`
    },
    "A2.21.3": {
      body: String.raw`A map can be undone when it is one-to-one and onto (A2.8.3). For the map $\mathbf v\mapsto A\mathbf v$ we look for a matrix $X$ with $AX=I$. Its first column $(x,y)$ must satisfy $A\begin{pmatrix}x\\y\end{pmatrix}=\mathbf e_1$, that is $ax+by=1$ and $cx+dy=0$. Eliminating $y$ gives $(ad-bc)x=d$, and eliminating $x$ gives $(ad-bc)y=-c$. The second column is found the same way from $\mathbf e_2$. The determinant appears as the number to divide by.

:::theorem thm-inv | The inverse of a 2×2 matrix | inverse of a matrix; invertible matrix
If $\det A=ad-bc\ne0$, then
$$A^{-1}=\frac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$$
satisfies $AA^{-1}=A^{-1}A=I$, and $\mathbf v\mapsto A^{-1}\mathbf v$ is the inverse of the map $\mathbf v\mapsto A\mathbf v$. If $\det A=0$, then no matrix $B$ has $AB=I$ or $BA=I$; the map is not onto, and some nonzero $\mathbf n$ has $A\mathbf n=\mathbf 0$, so it is not one-to-one.
:::

__Proof.__ Multiplying out, both products are $\frac1{ad-bc}\begin{pmatrix}ad-bc&0\\0&ad-bc\end{pmatrix}=I$. Then $A(A^{-1}\mathbf v)=\mathbf v$ and $A^{-1}(A\mathbf v)=\mathbf v$, so the two maps undo each other. If $\det A=0$ and $AB=I$, then $\det A\det B=\det I=1$ by {{ref:thm-detprod}}, which is impossible; the same holds for $BA$. By {{ref:thm-area}} every image lies on one line, so the map is not onto. Finally $A\begin{pmatrix}d\\-c\end{pmatrix}=\begin{pmatrix}ad-bc\\0\end{pmatrix}$ and $A\begin{pmatrix}b\\-a\end{pmatrix}=\begin{pmatrix}0\\bc-ad\end{pmatrix}$, and both are $\mathbf 0$. If $A$ is not the zero matrix, one of these two vectors is not $\mathbf 0$; if $A$ is the zero matrix, every vector is sent to $\mathbf 0$. $\square$

To undo two maps, undo the last one first: $(AB)^{-1}=B^{-1}A^{-1}$, as for functions in Section A2.8.4.

{{item:c-inv}}

### Systems of two equations

The system $ax+by=e$, $cx+dy=f$ is the single equation $A\mathbf v=\mathbf w$ with $\mathbf w=(e,f)$.

:::theorem thm-sys | Two linear equations in two unknowns | ; linear system, two equations; Cramer's rule
If $ad-bc\ne0$, the system $ax+by=e$, $cx+dy=f$ has exactly one solution,
$$x=\frac{ed-bf}{ad-bc},\qquad y=\frac{af-ce}{ad-bc}.$$
If $ad-bc=0$, it has no solution or infinitely many.
:::

__Proof.__ If $\det A\ne0$, multiplying $A\mathbf v=\mathbf w$ by $A^{-1}$ gives $\mathbf v=A^{-1}\mathbf w$, the one possible solution, and it is a solution; written out, it is the pair shown. If $\det A=0$ and $\mathbf v_0$ is a solution, take $\mathbf n\ne\mathbf 0$ with $A\mathbf n=\mathbf 0$ ({{ref:thm-inv}}). Then $A(\mathbf v_0+t\mathbf n)=\mathbf w$ for every number $t$, so there are infinitely many solutions. $\square$

The formulas are __Cramer's rule__: $x$ is $\det(\mathbf w,\text{second column})$ and $y$ is $\det(\text{first column},\mathbf w)$, each divided by $\det A$. In pictures (A1.2.3), two lines meet in one point, are parallel, or are the same line. When $\det A=0$ the rows are proportional, so the lines are parallel or equal, and the constants decide which. A determinant of $0$ therefore does not by itself mean that there is no solution.

{{item:ex-umd14}}

{{item:ex-ahsme57}}

{{item:ex-recover}}

### Practice

{{item:p-umd06}}

{{item:p-ahsme87}}

{{item:p-kinf}}

{{item:p-invol}}`
    },
    "A2.21.4": {
      body: String.raw`The turn $R_\theta$ through the angle $\theta$ about $\mathbf 0$ sends $\mathbf e_1$ to $(\cos\theta,\sin\theta)$ and $\mathbf e_2$, which is $90^\circ$ further on, to $(-\sin\theta,\cos\theta)$. Those are its columns.

:::theorem thm-rot | Rotation matrices | rotation matrix
The rotation through $\theta$ about $\mathbf 0$ has matrix
$$R_\theta=\begin{pmatrix}\cos\theta&-\sin\theta\\ \sin\theta&\cos\theta\end{pmatrix}.$$
Moreover $R_\alpha R_\beta=R_{\alpha+\beta}$, $R_\theta^{-1}=R_{-\theta}$ and $\det R_\theta=1$.
:::

__Proof.__ The columns are as found above, and a rotation is linear: it carries the parallelogram that adds two vectors to the parallelogram on their images, and stretches a vector by $k$ only along its own line. (Equivalently, the rotation formula (A2.16.5) has the form of {{ref:def-matrix}}.) Turning through $\beta$ and then through $\alpha$ is turning through $\alpha+\beta$, so $R_\alpha R_\beta=R_{\alpha+\beta}$, and $R_\theta R_{-\theta}=R_0=I$. The determinant is $\cos^2\theta+\sin^2\theta=1$. $\square$

Multiplying out $R_\alpha R_\beta$ and comparing its first column with that of $R_{\alpha+\beta}$ gives
$$\begin{aligned}\cos(\alpha+\beta)&=\cos\alpha\cos\beta-\sin\alpha\sin\beta,\\ \sin(\alpha+\beta)&=\sin\alpha\cos\beta+\cos\alpha\sin\beta:\end{aligned}$$
The addition formulas (A2.16) are the product of two rotation matrices, entry by entry. Rotations about $\mathbf 0$ commute, as their angles add.

Reflection in the $x$-axis is $F_0=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$. To reflect in the line $\ell$ through $\mathbf 0$ at the angle $\varphi$, turn $\ell$ onto the $x$-axis, reflect, and turn back: $F_\varphi=R_\varphi F_0R_{-\varphi}$ ({{ref:fig:refl}}).

{{fig:refl}}

:::theorem thm-refl | Reflection matrices | reflection matrix; composition of two reflections
The reflection in the line through $\mathbf 0$ at the angle $\varphi$ to the positive $x$-axis has matrix
$$F_\varphi=\begin{pmatrix}\cos2\varphi&\sin2\varphi\\ \sin2\varphi&-\cos2\varphi\end{pmatrix}.$$
It satisfies $\det F_\varphi=-1$ and $F_\varphi^2=I$, and two reflections compose to a rotation: $F_\alpha F_\beta=R_{2(\alpha-\beta)}$.
:::

__Proof.__ Write $c=\cos\varphi$ and $s=\sin\varphi$. Then
$$\begin{aligned}F_0R_{-\varphi}&=\begin{pmatrix}c&s\\s&-c\end{pmatrix},\\ R_\varphi F_0R_{-\varphi}&=\begin{pmatrix}c^2-s^2&2cs\\2cs&s^2-c^2\end{pmatrix},\end{aligned}$$
which is the stated matrix by the double-angle formulas (A2.17.1). Its determinant is $-\cos^22\varphi-\sin^22\varphi=-1$. Reflecting twice moves nothing, so $F_\varphi^2=I$. Finally, put $a=2\alpha$ and $b=2\beta$ and multiply $F_\alpha F_\beta$ entry by entry. The diagonal entries are $\cos a\cos b+\sin a\sin b=\cos(a-b)$ and $\sin a\sin b+\cos a\cos b=\cos(a-b)$; the lower-left entry is $\sin a\cos b-\cos a\sin b=\sin(a-b)$, and the upper-right entry is its negative. So
$$F_\alpha F_\beta=\begin{pmatrix}\cos(a-b)&-\sin(a-b)\\ \sin(a-b)&\cos(a-b)\end{pmatrix}=R_{a-b}.\qquad\square$$

The determinant separates the two kinds of map: a rotation keeps the direction in which a triangle's vertices run ($\det=1$) and a reflection reverses it ($\det=-1$). Section G2.12.4 found the same composition rule by geometry: two reflections in lines meeting at an angle $\gamma$ make a rotation through $2\gamma$.

{{item:c-refl}}

Two other families are the __scalings__ $\begin{pmatrix}p&0\\0&q\end{pmatrix}$, which stretch the axes by $p$ and $q$, and the __shears__ $\begin{pmatrix}1&k\\0&1\end{pmatrix}$, which slide each horizontal line sideways by $k$ times its height. Neither keeps lengths in general. The maps that keep every length are exactly the two families above.

:::theorem thm-iso | Linear maps that keep lengths | ; isometry, linear
A linear map of the plane keeps all lengths exactly when it is a rotation $R_\theta$ or a reflection $F_\varphi$.
:::

__Proof.__ Rotations and reflections keep lengths. Conversely, suppose that $T$ is linear and keeps lengths, and let $\mathbf p=T(\mathbf e_1)$ and $\mathbf q=T(\mathbf e_2)$. Then $|\mathbf p|=|\mathbf q|=1$ and $|\mathbf p+\mathbf q|=|T(\mathbf e_1+\mathbf e_2)|=\sqrt2$, so $2=|\mathbf p|^2+2\,\mathbf p\cdot\mathbf q+|\mathbf q|^2=2+2\,\mathbf p\cdot\mathbf q$, and $\mathbf p\perp\mathbf q$. Write $\mathbf p=(\cos\theta,\sin\theta)$. The unit vectors perpendicular to $\mathbf p$ are $(-\sin\theta,\cos\theta)$, which makes $T=R_\theta$, and $(\sin\theta,-\cos\theta)$, which makes $T=F_{\theta/2}$. $\square$

### Translations and turns about other points

A translation $\mathbf v\mapsto\mathbf v+\mathbf c$ with $\mathbf c\ne\mathbf 0$ is not linear: it moves $\mathbf 0$. The rotation through $\theta$ about a point $P$ moves $P$ to the origin, turns, and moves back: $\mathbf v\mapsto P+R_\theta(\mathbf v-P)$. Every composite of rotations, reflections, scalings and translations has the form $\mathbf v\mapsto A\mathbf v+\mathbf c$, and composing two such maps,
$$A(B\mathbf v+\mathbf d)+\mathbf c=AB\mathbf v+(A\mathbf d+\mathbf c),$$
multiplies the matrices and carries the translations along.

{{item:ex-amc24}}

{{item:ex-amc21}}

{{item:ex-amc20}}

### Practice

{{item:p-amc16}}

{{item:p-amc04}}

{{item:p-amc22}}

{{item:p-tworefl}}`
    },
    "A2.21.5": {
      body: String.raw`The recurrence $a_{n+1}=pa_n+qa_{n-1}$ moves the pair $(a_n,a_{n-1})$ to $(a_{n+1},a_n)$, so
$$\begin{pmatrix}a_{n+1}\\a_n\end{pmatrix}=\begin{pmatrix}p&q\\1&0\end{pmatrix}\begin{pmatrix}a_n\\a_{n-1}\end{pmatrix},$$
$$\begin{pmatrix}a_{n+1}\\a_n\end{pmatrix}=\begin{pmatrix}p&q\\1&0\end{pmatrix}^n\begin{pmatrix}a_1\\a_0\end{pmatrix}.$$
Each step is one multiplication, and $n$ steps are one power. Powers also make sense of the opening question: repeating a rule $n$ times is the matrix $A^n$.

{{item:c-pow}}

For the Fibonacci numbers ($F_0=0$, $F_1=1$, $F_{n+1}=F_n+F_{n-1}$) the step matrix is $Q=\begin{pmatrix}1&1\\1&0\end{pmatrix}$, and its powers hold the sequence itself.

:::theorem thm-fib | Powers of the Fibonacci matrix | Fibonacci matrix; Cassini's identity; Fibonacci numbers, addition formula
For $n\ge1$,
$$Q^n=\begin{pmatrix}F_{n+1}&F_n\\F_n&F_{n-1}\end{pmatrix}.$$
Consequently $F_{n+1}F_{n-1}-F_n^2=(-1)^n$ and $F_{m+n}=F_{m+1}F_n+F_mF_{n-1}$ for $m,n\ge1$.
:::

__Proof.__ For $n=1$ the matrix is $\begin{pmatrix}F_2&F_1\\F_1&F_0\end{pmatrix}=Q$. If the formula holds for $n$, then
$$\begin{aligned}Q^{n+1}=Q^nQ&=\begin{pmatrix}F_{n+1}+F_n&F_{n+1}\\F_n+F_{n-1}&F_n\end{pmatrix}\\&=\begin{pmatrix}F_{n+2}&F_{n+1}\\F_{n+1}&F_n\end{pmatrix}.\end{aligned}$$
Taking determinants, $F_{n+1}F_{n-1}-F_n^2=\det(Q^n)=(\det Q)^n=(-1)^n$ by {{ref:thm-detprod}}. The top right entry of $Q^{m+n}=Q^mQ^n$ is $F_{m+1}F_n+F_mF_{n-1}$. $\square$

### The equation every $2\times2$ matrix satisfies

A power of a matrix can be found without multiplying it out step by step.

:::theorem thm-ch | The quadratic equation of a matrix | the Cayley–Hamilton theorem; trace of a matrix
Let $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$, with __trace__ $t=a+d$ and determinant $\Delta=ad-bc$. Then
$$A^2=tA-\Delta I.$$
Hence $A^n=p_nA-\Delta p_{n-1}I$ for $n\ge1$, where $p_0=0$, $p_1=1$ and $p_{n+1}=tp_n-\Delta p_{n-1}$.
:::

__Proof.__ The square is $A^2=\begin{pmatrix}a^2+bc&ab+bd\\ac+cd&bc+d^2\end{pmatrix}$ and $tA=\begin{pmatrix}a^2+ad&ab+bd\\ac+cd&ad+d^2\end{pmatrix}$. Their difference is $\begin{pmatrix}bc-ad&0\\0&bc-ad\end{pmatrix}=-\Delta I$. For the powers, $n=1$ reads $A=A$. If $A^n=p_nA-\Delta p_{n-1}I$, then
$$\begin{aligned}A^{n+1}&=p_nA^2-\Delta p_{n-1}A\\&=p_n(tA-\Delta I)-\Delta p_{n-1}A\\&=(tp_n-\Delta p_{n-1})A-\Delta p_nI\\&=p_{n+1}A-\Delta p_nI.\qquad\square\end{aligned}$$

The sequence $p_n$ is a second-order recurrence with characteristic equation $r^2-tr+\Delta=0$ (A2.10.4), so a closed form for $A^n$ comes from the roots of that quadratic.

{{item:ex-ch}}

### Turning and stretching

The matrix $\begin{pmatrix}a&-b\\b&a\end{pmatrix}$ sends $(x,y)$ to $(ax-by,\,bx+ay)$, the real and imaginary parts of $(a+bi)(x+yi)$. Writing $a+bi=r(\cos\theta+i\sin\theta)$ (A2.20.2), the matrix is $rR_\theta$: it turns through $\theta$ and stretches by $r$. Its $n$th power is $r^nR_{n\theta}$, which is de Moivre's formula written as a matrix.

{{item:ex-amc08}}

### Counting walks

A __graph__ is a set of vertices, some pairs of which are joined by edges (C2.11 studies graphs in general). A __walk__ of length $k$ is a sequence of $k$ steps, each along an edge, and it may repeat vertices and edges. Number the vertices $1,2,\dots,m$. The __adjacency matrix__ is the $m\times m$ matrix whose entry in row $i$ and column $j$ is $1$ if $i$ and $j$ are joined and $0$ if not. Square matrices of any size multiply by the same row-times-column rule.

:::theorem thm-walk | Counting walks with powers | ; walks, counted by matrix powers; adjacency matrix
Let $A$ be the adjacency matrix of a graph. For $k\ge1$, the entry in row $i$ and column $j$ of $A^k$ is the number of walks of length $k$ from vertex $i$ to vertex $j$.
:::

__Proof.__ For $k=1$, a walk of length $1$ is one edge. Suppose the statement holds for $k$. A walk of length $k+1$ from $i$ to $j$ is a walk of length $k$ from $i$ to some vertex $h$, followed by an edge from $h$ to $j$. Their number is $\sum_h(A^k)_{ih}A_{hj}$, which is row $i$ of $A^k$ times column $j$ of $A$: the entry of $A^{k+1}$. $\square$

{{fig:graph}}

{{item:ex-walk}}

### Fixed directions

Sometimes a matrix only stretches a vector: $A\mathbf v=\lambda\mathbf v$. Then $A^n\mathbf v=\lambda^n\mathbf v$, and if a starting vector is a combination of two such vectors, its images are easy to follow. For $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$, $A(1,1)=3(1,1)$ and $A(1,-1)=(1,-1)$. Since $\mathbf e_1=\frac12(1,1)+\frac12(1,-1)$,
$$A^n\mathbf e_1=\tfrac12\left(3^n+1,\;3^n-1\right).$$
Finding such directions in general belongs to a later course; no problem in this book requires it.

### Practice

{{item:p-col15}}

{{item:p-fib}}

{{item:p-k3}}

{{item:p-pow2}}`
    },
    "A2.21.6": {
      body: String.raw`Section A1.2.6 solved three equations in three unknowns by elimination. Here the same steps are written as operations on a table of numbers, so that we can say in advance how many solutions there are. The __augmented matrix__ of a system lists the coefficients of each equation in a row, with the constant after a bar:
$$\begin{gathered}x+y+z=1,\quad x+2y+3z=2\\ \leftrightarrow\ \left(\begin{array}{ccc|c}1&1&1&1\\1&2&3&2\end{array}\right).\end{gathered}$$
Three __row operations__ change a system into one with the same solutions, because each can be undone by another of the same kind: swap two rows; multiply a row by a nonzero number; add a multiple of one row to another.

A matrix is in __echelon form__ when the first nonzero entry of each row, its __pivot__, lies to the right of the pivot of the row above, and any rows of zeros come last. Elimination reaches echelon form: use the first row to clear the first column below it, then repeat on the rows below.

:::theorem thm-class | Classifying a linear system | echelon form; pivot; rank of a system; free variable
Bring the augmented matrix of a system in $n$ unknowns to echelon form, and let $r$ be the number of pivots in the coefficient part. If some row reads $0=c$ with $c\ne0$, there is no solution. Otherwise the unknowns without a pivot are __free__. Each choice of their values gives exactly one solution, found by back-substitution, so there is exactly one solution when $r=n$, and infinitely many, described by $n-r$ free parameters, when $r<n$.
:::

__Proof.__ The row operations do not change the set of solutions. A row $0=c$ with $c\ne0$ cannot hold. Otherwise, work up from the last nonzero row. Each row determines its pivot unknown from the unknowns to its right, all of which are either free or already found, and it places no other condition on them. So every choice of the free unknowns extends in exactly one way. $\square$

The number $r$ is the __rank__. Different sequences of row operations always give the same $r$, a fact we do not need: the count of solutions, which is what the theorem decides, does not depend on how we got there. For a square system of three equations, Section A2.21.7 states that the $3\times3$ determinant decides the count: exactly one solution when it is not $0$, and otherwise none or infinitely many. A system whose constants are all $0$ always has the solution $x=y=z=0$, so it has another solution exactly when $r<n$.

{{item:c-rank}}

{{item:ex-param}}

{{item:ex-ahsme73}}

Sometimes only one combination of the unknowns is asked for. Then look for numbers to multiply the equations by so that their sum is the requested expression. The system need not determine every unknown.

{{item:ex-hmmt02}}

Cramer's rule extends to three unknowns, with $3\times3$ determinants in place of $2\times2$ ones. For hand computation, elimination is almost always shorter.

### Practice

{{item:p-target}}

{{item:p-infa}}

{{item:p-amc00}}

{{item:ch-amc22}}`
    },
    "A2.21.7": {
      body: String.raw`The __determinant__ of a $3\times3$ matrix $M$ with columns $\mathbf a$, $\mathbf b$, $\mathbf c$ is the triple product $\mathbf a\cdot(\mathbf b\times\mathbf c)$. Its absolute value is the volume of the parallelepiped on the three columns (G2.14.2), which is the image of the unit cube. So $\det M$ is the factor by which $M$ multiplies volumes, with a sign for orientation. Writing out the cross product gives the formula in the entries. With $M=\begin{pmatrix}a_1&b_1&c_1\\a_2&b_2&c_2\\a_3&b_3&c_3\end{pmatrix}$,
$$\begin{aligned}\det M&=a_1\begin{vmatrix}b_2&c_2\\b_3&c_3\end{vmatrix}-a_2\begin{vmatrix}b_1&c_1\\b_3&c_3\end{vmatrix}+a_3\begin{vmatrix}b_1&c_1\\b_2&c_2\end{vmatrix}\\&=a_1b_2c_3+a_2b_3c_1+a_3b_1c_2\\&\quad-a_1b_3c_2-a_2b_1c_3-a_3b_2c_1.\end{aligned}$$
This is the __expansion__ down the first column. Each entry is multiplied by the $2\times2$ determinant left when its row and column are deleted, its __minor__, with the signs $+,-,+$. Each of the six products takes one entry from each row and one from each column.

{{item:c-det3}}

:::theorem thm-rowops | Rules for 3×3 determinants | ; determinant, row operations; transpose of a matrix; cofactor expansion
Let $M$ be a $3\times3$ matrix, and $M^{\mathsf T}$ its __transpose__, whose rows are the columns of $M$. Then:
1. $\det M^{\mathsf T}=\det M$, so every rule for columns is also a rule for rows;
2. swapping two columns changes the sign of the determinant;
3. multiplying a column by $k$ multiplies the determinant by $k$, and the determinant is additive in each column;
4. adding a multiple of one column to another does not change the determinant;
5. the determinant can be expanded along any row or column, with the signs $+$ and $-$ alternating like a chessboard that has $+$ in the top left corner.
:::

__Proof.__ The six products are the same whether they are listed by rows or by columns, and each keeps its sign, so (1) holds. Swapping two columns pairs the six products off, each with one of the opposite sign: swapping $\mathbf b$ and $\mathbf c$, for example, exchanges $a_1b_2c_3$ with $a_1b_3c_2$. This gives (2). Each product has exactly one factor from each column, so the determinant is a linear expression in the entries of any one column, which is (3). By (2), a matrix with two equal columns has a determinant equal to its own negative, so it is $0$. Then by (3), adding $k\mathbf b$ to $\mathbf a$ adds $k\det(\mathbf b,\mathbf b,\mathbf c)=0$, which is (4). For (5), each expansion is the same six products grouped by the entries of one row or column, with the signs read off the six-term formula. $\square$

Two more facts are stated without proof. First, $\det(MN)=\det M\det N$, because $M$ and $N$ multiply volumes by their determinants and the composite multiplies them by both. Second, a $3\times3$ system $M\mathbf x=\mathbf b$ has exactly one solution when $\det M\ne0$, and none or infinitely many when $\det M=0$, as for two unknowns ({{ref:thm-sys}}). When $\det M\ne0$, $M^{-1}$ is $\frac1{\det M}$ times the matrix whose entry in row $i$ and column $j$ is the signed minor of the entry in row $j$ and column $i$, the __adjugate__. In the $2\times2$ case this is {{ref:thm-inv}}.

{{item:ex-col06}}

{{item:ex-utah09}}

### Changing coordinates

Turn the axes through $\theta$, so that the new unit vectors are the columns of $R_\theta$. A point with new coordinates $(X,Y)$ is then $X(\cos\theta,\sin\theta)+Y(-\sin\theta,\cos\theta)$, that is
$$\begin{pmatrix}x\\y\end{pmatrix}=R_\theta\begin{pmatrix}X\\Y\end{pmatrix}.$$
Substituting into a quadratic expression $ax^2+bxy+cy^2$ gives another quadratic expression in $X$ and $Y$. By the double-angle formulas (A2.17.1), the term in $XY$ disappears when $\tan2\theta=\frac b{a-c}$ (or $\theta=45^\circ$ if $a=c$). The curve $ax^2+bxy+cy^2=k$ is then a familiar ellipse or hyperbola in the turned axes. Geometry III studies these curves.

{{item:ex-smt24}}

### Practice

{{item:p-col53}}

{{item:p-homog}}

{{item:p-lehigh17}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

A linear rule of the plane is a matrix, and its columns are the images of $\mathbf e_1$ and $\mathbf e_2$. Applying one rule after another multiplies the matrices, from right to left. The determinant is the factor by which areas change; it decides whether the rule can be undone and whether a system has exactly one solution. Rotations and reflections are the matrices that keep lengths, with determinants $1$ and $-1$. Powers of a matrix step a recurrence forward and count walks in a graph, and $A^2=tA-\Delta I$ turns those powers back into a recurrence. Elimination classifies every linear system, and $3\times3$ determinants follow the same rules as $2\times2$ ones.

### Signals to look for

- A rule that sends $(x,y)$ to two linear expressions: its matrix, whose columns are the images of $\mathbf e_1$ and $\mathbf e_2$.
- The images of two other vectors given: use linearity, or solve for the matrix.
- Two transformations in turn: multiply, the first one on the right, and do not assume they commute.
- An area after a linear map: multiply by $\lvert\det A\rvert$.
- A system with a parameter: the determinant; where it is $0$, check the constants for no solution or infinitely many.
- Rotations and reflections: $R_\theta$ and $F_\varphi$; two reflections make a rotation through twice the angle between their lines.
- A turn about a point other than the origin: translate it to the origin, turn, and translate back.
- $A^n$ for a large $n$: repeated squaring, a pattern, or $A^2=tA-\Delta I$.
- A second-order linear recurrence, or a count of walks: a power of a matrix.

### Where this goes next

Try hiding a matrix calculation in an expression. For $x\ne0$, put $s=x+1/x$ and $u_n=x^n+x^{-n}$. Multiplication gives $su_n=u_{n+1}+u_{n-1}$, so the pair $(u_n,u_{n-1})$ advances to $(su_n-u_{n-1},u_n)$. Starting from $(s,2)$ gives $u_2=s^2-2$. In Chapter A3.1 the challenge comes one step earlier. Which combination of the given quantities should you call $s$?

Volume III's Section A3.9.5 compares matrices with complex multiplication for repeated transformations, and Section C2.11.6 and Volume III's counting chapters count walks and states with matrices.

### Reference cards

- [[matrix-multiplication]] Products and powers of matrices, applied from right to left.
- [[determinant-basics]] The determinant of a $2\times2$ or $3\times3$ matrix.
- [[determinant-geometric]] The determinant as the factor by which areas change.
- [[matrix-inverse]] The inverse of a matrix, which exists exactly when the determinant is not $0$.
- [[rotation-reflection-matrices]] The matrices of rotations and reflections, which keep lengths.
- [[cayley-hamilton]] The equation a matrix satisfies, which reduces its powers.
- [[linear-elimination]] Solving and classifying a linear system by elimination.`
  },
  items: {
    "open-first": {
      kind: "checkpoint",
      q: String.raw`The rule $L$ sends $(x,y)$ to $(2x+y,\;x+y)$. Applying $L$ twice sends $(x,y)$ to $(ax+by,\;cx+dy)$. Find $a+b+c+d$.`,
      answer: "13",
      solution: String.raw`$L(L(x,y))=L(2x+y,\,x+y)=\big(2(2x+y)+(x+y),\;(2x+y)+(x+y)\big)=(5x+3y,\;3x+2y)$. So $a+b+c+d=5+3+3+2=13$.`
    },
    "c-images": {
      kind: "checkpoint",
      q: String.raw`A linear map $T$ sends $(1,0)$ to $(3,1)$ and $(0,1)$ to $(-1,2)$. Find the second coordinate of $T(2,5)$.`,
      answer: "12",
      solution: String.raw`$(2,5)=2\mathbf e_1+5\mathbf e_2$, so $T(2,5)=2(3,1)+5(-1,2)=(1,12)$ ({{ref:fig:c-images}}). The second coordinate is $12$.

{{fig:c-images}}`
    },
    "ex-images": {
      kind: "example",
      title: "Images of two other vectors",
      problem: String.raw`A linear map $T$ sends $(1,1)$ to $(3,5)$ and $(1,-1)$ to $(1,-1)$. Find its matrix.`,
      solution: String.raw`The columns are $T(\mathbf e_1)$ and $T(\mathbf e_2)$, so write $\mathbf e_1$ and $\mathbf e_2$ with the given vectors: $\mathbf e_1=\frac12\big((1,1)+(1,-1)\big)$ and $\mathbf e_2=\frac12\big((1,1)-(1,-1)\big)$ ({{ref:fig:ex-images}}). By linearity,
$$\begin{aligned}T(\mathbf e_1)&=\tfrac12\big((3,5)+(1,-1)\big)=(2,2),\\ T(\mathbf e_2)&=\tfrac12\big((3,5)-(1,-1)\big)=(1,3),\end{aligned}$$
and the matrix is $\begin{pmatrix}2&1\\2&3\end{pmatrix}$. Check: it sends $(1,1)$ to $(3,5)$ and $(1,-1)$ to $(1,-1)$. Any two vectors that are not parallel would do, because $\mathbf e_1$ and $\mathbf e_2$ are combinations of them (A2.21.3 finds the combinations in general).

{{fig:ex-images}}`
    },
    "c-square": {
      kind: "checkpoint",
      q: String.raw`Which statement holds for every pair of $2\times2$ matrices $A$ and $B$?`,
      choices: [String.raw`$(A+B)^2=A^2+2AB+B^2$`, String.raw`$(AB)^2=A^2B^2$`, String.raw`$(A+B)^2=A^2+AB+BA+B^2$`, String.raw`If $AB=O$, the zero matrix, then $A=O$ or $B=O$`],
      answer: "C",
      solution: String.raw`Expand with the distributive laws of {{ref:thm-rules}}, keeping the order of every product: $(A+B)(A+B)=A^2+AB+BA+B^2$. Choice (A) is the tempting one: it is (C) with $BA$ replaced by $AB$, which ordinary algebra allows and matrices do not. For the shear $S$ and the quarter turn $R$ in the proof of {{ref:thm-rules}}, $(S+R)^2$ and $S^2+2SR+R^2$ differ by $RS-SR=\begin{pmatrix}-1&0\\0&1\end{pmatrix}$. Choice (B) makes the same mistake, since $(AB)^2=ABAB$; it fails for $S$ and $R$ too. Choice (D) carries over a fact about numbers: $N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$ is not $O$, but $NN=O$.`
    },
    "ex-comm": {
      kind: "example",
      title: "The matrices that commute with a shear",
      problem: String.raw`Find every matrix $A$ with $AS=SA$, where $S=\begin{pmatrix}1&1\\0&1\end{pmatrix}$.`,
      solution: String.raw`Let $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$. Then
$$AS=\begin{pmatrix}a&a+b\\c&c+d\end{pmatrix},\qquad SA=\begin{pmatrix}a+c&b+d\\c&d\end{pmatrix}.$$
Comparing entries: $a=a+c$ gives $c=0$; $a+b=b+d$ gives $a=d$; the others then agree. So the answer is every matrix $\begin{pmatrix}a&b\\0&a\end{pmatrix}$, that is $aI+bN$ with $N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$. As expected, $I$ and $S=I+N$ itself are on the list. A rotation through $90^\circ$ is not, which matches {{ref:thm-rules}}.`
    },
    "p-utah09": {
      kind: "practice", slug: "2009-utah-state-math-contest-senior-11",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`$A^2=\begin{pmatrix}2&1\\0&2\end{pmatrix}^2=\begin{pmatrix}4&4\\0&4\end{pmatrix}$, and squaring again, $A^4=\begin{pmatrix}16&32\\0&16\end{pmatrix}$: (a). Squaring twice takes two products instead of three.`
    },
    "p-lin": {
      kind: "practice",
      problem: String.raw`Which of these maps of the plane is linear?`,
      choices: [String.raw`$(x,y)\mapsto(x+1,\,y)$`, String.raw`$(x,y)\mapsto(xy,\,y)$`, String.raw`$(x,y)\mapsto(2x-y,\,3y)$`, String.raw`$(x,y)\mapsto(x,\,|y|)$`],
      answer: "C",
      solution: String.raw`The third map is $\mathbf v\mapsto\begin{pmatrix}2&-1\\0&3\end{pmatrix}\mathbf v$, which is linear by {{ref:thm-columns}}. The first moves $\mathbf 0$ to $(1,0)$, but a linear map fixes $\mathbf 0$. The second sends $(2,2)$ to $(4,2)$, not twice the image $(1,1)$ of $(1,1)$. The fourth sends $(0,-1)$ to $(0,1)$, not to minus the image of $(0,1)$.`
    },
    "p-recover": {
      kind: "practice",
      problem: String.raw`A linear map $T$ has $T(1,2)=(4,1)$ and $T(2,3)=(7,1)$. If $T(5,9)=(p,q)$, find $p+q$.`,
      answer: "23",
      solution: String.raw`Write $(5,9)=\alpha(1,2)+\beta(2,3)$: $\alpha+2\beta=5$ and $2\alpha+3\beta=9$ give $\beta=1$ and $\alpha=3$. By linearity, $T(5,9)=3(4,1)+(7,1)=(19,4)$, so $p+q=23$. The matrix of $T$ is never needed.`
    },
    "p-nilp": {
      kind: "practice",
      problem: String.raw`How many $2\times2$ matrices with every entry in $\{-1,0,1\}$ satisfy $A^2=O$, where $O$ is the matrix of zeros?`,
      hints: [String.raw`What are the entries of $A^2$ for $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$? What do the off-diagonal ones say?`],
      answer: "9",
      solution: String.raw`$A^2=\begin{pmatrix}a^2+bc&b(a+d)\\c(a+d)&d^2+bc\end{pmatrix}$. If $a+d\ne0$, the off-diagonal entries force $b=c=0$, and then $a^2=d^2=0$, so $a+d=0$ after all. So $d=-a$, and the conditions reduce to $a^2+bc=0$. If $a=0$, then $bc=0$: $5$ choices of $(b,c)$. If $a=\pm1$, then $bc=-1$: $(b,c)=(1,-1)$ or $(-1,1)$, $2$ choices for each sign of $a$. In all, $5+4=9$.`
    },
    "c-det": {
      kind: "checkpoint",
      q: String.raw`The matrix $\begin{pmatrix}3&1\\1&2\end{pmatrix}$ sends the unit square to a parallelogram. Find its area.`,
      answer: "5",
      solution: String.raw`The parallelogram is spanned by the columns $(3,1)$ and $(1,2)$ ({{ref:fig:c-det}}). Its area is $|3\cdot2-1\cdot1|=5$ (G2.13.4).

{{fig:c-det}}`
    },
    "ex-ellipse": {
      kind: "example",
      title: "The area of an ellipse",
      problem: String.raw`Find the area enclosed by the ellipse $\dfrac{x^2}9+\dfrac{y^2}4=1$.`,
      solution: String.raw`The map $(u,v)\mapsto(3u,2v)$, with matrix $\begin{pmatrix}3&0\\0&2\end{pmatrix}$, sends the unit disk onto the region: $(x,y)=(3u,2v)$ satisfies $\frac{x^2}9+\frac{y^2}4=u^2+v^2\le1$ exactly when $(u,v)$ is in the disk ({{ref:fig:ex-ellipse}}). By {{ref:thm-area}} the area is $|\det|\cdot\pi=6\pi$. In the same way, an ellipse with semi-axes $a$ and $b$ encloses the area $\pi ab$.

{{fig:ex-ellipse}}`
    },
    "ex-amc09": {
      kind: "example", slug: "2009-amc-12b-22",
      title: "Counting parallelograms by their determinant",
      solution: String.raw`Write $B=(a,a)$ and $D=(b,kb)$ with $a$, $b$ positive integers (the vertices are lattice points in the first quadrant) ({{ref:fig:ex-amc09}}). The parallelogram on $\overrightarrow{AB}$ and $\overrightarrow{AD}$ has area
$$|\det(B,D)|=|a\cdot kb-a\cdot b|=ab(k-1),$$
and $C=B+D$ is in the first quadrant automatically. So we count triples of positive integers $(a,b,m)$, with $m=k-1\ge1$, whose product is $10^6=2^65^6$. The six factors $2$ are shared among three numbers in $\binom82=28$ ways, and so are the six factors $5$, for $28^2=784$ parallelograms: (C).

{{fig:ex-amc09}}`
    },
    "p-ahsme50": {
      kind: "practice", slug: "1950-ahsme-38",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`With the given rule, $\begin{vmatrix}2x&1\\x&x\end{vmatrix}=2x\cdot x-1\cdot x$, so the equation is $2x^2-x-3=0$, or $(2x-3)(x+1)=0$: two values, $x=\frac32$ and $x=-1$. (B).`
    },
    "p-hmmt17": {
      kind: "practice", slug: "2017-hmmt-november-theme-1",
      answer: "66", prompt: "Enter the integer answer.",
      solution: String.raw`Count the quadruples with $ad=bc$ and subtract from $3^4=81$. Products of two numbers from $\{1,2,3\}$: the value $1$ arises in $1$ way, $2$ in $2$ ways ($1\cdot2$, $2\cdot1$), $3$ in $2$ ways, $4$ in $1$, $6$ in $2$ and $9$ in $1$. Then $ad=bc$ happens $1^2+2^2+2^2+1^2+2^2+1^2=15$ times, and $81-15=66$ quadruples form a basis. Geometrically, $ad=bc$ says that the two vectors are parallel.`
    },
    "p-area": {
      kind: "practice",
      problem: String.raw`The matrix $\begin{pmatrix}a&2\\1&a\end{pmatrix}$, with $a>0$, sends the triangle with vertices $(0,0)$, $(1,0)$, $(0,1)$ to a triangle of area $\frac32$. Find $a$.`,
      answer: "sqrt(5)",
      solution: String.raw`The triangle has area $\frac12$, so by {{ref:thm-area}} its image has area $\frac12|a^2-2|$ ({{ref:fig:p-area}}). Then $|a^2-2|=3$, so $a^2=5$ (the other case, $a^2=-1$, is impossible), and $a=\sqrt5$.

{{fig:p-area}}`
    },
    "p-detprod": {
      kind: "practice",
      problem: String.raw`$A$ and $B$ are $2\times2$ matrices with $\det A=3$ and $\det B=-2$. Find $\det(2AB^2)$.`,
      answer: "48",
      solution: String.raw`By {{ref:thm-detprod}}, $\det(AB^2)=3\cdot(-2)^2=12$. Multiplying a $2\times2$ matrix by $2$ multiplies both columns by $2$, so the determinant is multiplied by $4$: $\det(2AB^2)=48$.`
    },
    "c-inv": {
      kind: "checkpoint",
      q: String.raw`Let $A=\begin{pmatrix}2&1\\5&3\end{pmatrix}$. Find the entry in row $2$, column $1$ of $A^{-1}$.`,
      answer: "-5",
      solution: String.raw`$\det A=6-5=1$, so $A^{-1}=\begin{pmatrix}3&-1\\-5&2\end{pmatrix}$, and the entry is $-5$. Check: $\begin{pmatrix}2&1\\5&3\end{pmatrix}\begin{pmatrix}3&-1\\-5&2\end{pmatrix}=I$.`
    },
    "ex-umd14": {
      kind: "example", slug: "2014-umd-hsmc-part-i-6",
      title: "A zero determinant, then the constants",
      solution: String.raw`For there to be no solution, the determinant must be $0$ ({{ref:thm-sys}}): $36n-12p=0$, so $p=3n$. A prime that is $3$ times a positive integer is $3$, with $n=1$. That only makes the lines parallel, so check the constants. The system becomes $36x+3y=9$, that is $12x+y=3$, and $12x+y=8$: two parallel lines that do not meet, so Euler wins. Fermat chose $3$: (A).`
    },
    "ex-ahsme57": {
      kind: "example", slug: "1957-ahsme-41",
      title: "A parameter that makes the determinant vanish",
      solution: String.raw`The determinant is $a(-a)-(a-1)(a+1)=1-2a^2$, which is $0$ exactly when $a=\pm\frac{\sqrt2}2$. For those values check that the system has no solution rather than infinitely many. The second row is $k$ times the first with $k=\frac{a+1}a$, and indeed $k(a-1)=\frac{a^2-1}a=\frac{-a^2}a=-a$ because $a^2=\frac12$. The constants would need $1=k\cdot1$, but $k=1+\frac1a=1\pm\sqrt2\ne1$. So there is no solution: (D).`
    },
    "ex-recover": {
      kind: "example",
      title: "Undoing a map",
      problem: String.raw`The matrix $A=\begin{pmatrix}2&1\\1&1\end{pmatrix}$ sends a triangle to the triangle with vertices $(0,0)$, $(3,2)$ and $(1,1)$. Find the original triangle and its area.`,
      solution: String.raw`$\det A=1$, so $A^{-1}=\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$, which sends $(0,0)$, $(3,2)$, $(1,1)$ to $(0,0)$, $(1,1)$, $(0,1)$ ({{ref:fig:ex-recover}}). That is the original triangle, of area $\frac12$. As a check, the image has area $\frac12|3\cdot1-2\cdot1|=\frac12$, which is the same because $|\det A|=1$.

{{fig:ex-recover}}`
    },
    "p-umd06": {
      kind: "practice", slug: "2006-umd-hsmc-part-i-3",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`No solution needs a zero determinant: $3(-8)-2a=0$, so $a=-12$. Then the second equation is $-12x-8y=9$, while $-4$ times the first is $-12x-8y=-32$: parallel lines, no solution. (E).`
    },
    "p-ahsme87": {
      kind: "practice", slug: "1987-ahsme-11",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`The determinant is $1\cdot1-(-1)c=1+c$. If $c=-1$, the lines are parallel ($x-y=2$ and $x-y=-3$), with no solution. Otherwise Cramer's rule gives $x=\frac{5}{1+c}$ and $y=\frac{3-2c}{1+c}$. Then $x>0$ means $c>-1$, and $y>0$ then means $c<\frac32$: (E).`
    },
    "p-kinf": {
      kind: "practice",
      problem: String.raw`For which value of $k$ does the system $kx+2y=3$, $8x+ky=6$ have infinitely many solutions?`,
      answer: "4",
      solution: String.raw`The determinant $k^2-16$ must be $0$, so $k=\pm4$. For $k=4$ the second equation, $8x+4y=6$, is twice the first: infinitely many solutions. For $k=-4$, $-2$ times the first equation is $8x-4y=-6$, while the second is $8x-4y=6$: no solution. So $k=4$.`
    },
    "p-invol": {
      kind: "practice",
      problem: String.raw`For which $k$ is $\begin{pmatrix}3&k\\-4&-3\end{pmatrix}$ its own inverse?`,
      answer: "2",
      solution: String.raw`Squaring, $\begin{pmatrix}3&k\\-4&-3\end{pmatrix}^2=\begin{pmatrix}9-4k&3k-3k\\-12+12&-4k+9\end{pmatrix}=(9-4k)I$, which is $I$ exactly when $k=2$. Like a reflection, the matrix then has trace $0$ and determinant $-9+8=-1$. It is not a reflection, since it sends $(1,0)$ to $(3,-4)$ and so does not keep lengths, but it undoes itself all the same.`
    },
    "c-refl": {
      kind: "checkpoint",
      q: String.raw`The point $(5,0)$ is reflected in the line $y=2x$. Find the $y$-coordinate of its image.`,
      answer: "4",
      solution: String.raw`The line makes the angle $\varphi$ with $\tan\varphi=2$, so by the double-angle formulas (A2.17.1) $\cos2\varphi=\frac{1-4}{1+4}=-\frac35$ and $\sin2\varphi=\frac{2\cdot2}{1+4}=\frac45$ ({{ref:fig:c-refl}}). The image of $(5,0)$ is $5$ times the first column of $F_\varphi$: $(-3,4)$. Check: the midpoint $(1,2)$ is on the line, and $(-8,4)$ is perpendicular to $(1,2)$.

{{fig:c-refl}}`
    },
    "ex-amc24": {
      kind: "example", slug: "2024-amc-10a-13",
      title: "Which pairs commute",
      solution: String.raw`Call the maps $T(\mathbf v)=\mathbf v+(2,0)$, $R=R_{90^\circ}$, $F=F_0$ and $D=2I$. The dilation $D$ commutes with every matrix, so with $R$ and $F$. $R$ and $F$ do not commute: $RF=\begin{pmatrix}0&1\\1&0\end{pmatrix}$ but $FR=\begin{pmatrix}0&-1\\-1&0\end{pmatrix}$. A translation and a linear map $A$ commute when $A(\mathbf v+\mathbf t)=A\mathbf v+\mathbf t$ for all $\mathbf v$, that is when $A\mathbf t=\mathbf t$ for $\mathbf t=(2,0)$. Now $F(2,0)=(2,0)$, but $R(2,0)=(0,2)$ and $D(2,0)=(4,0)$. So exactly three pairs commute, $D$ with $R$, $D$ with $F$, and $T$ with $F$: (C).`
    },
    "ex-amc21": {
      kind: "example", slug: "2021-spring-amc-10b-9",
      title: "Working backwards through an affine map",
      solution: String.raw`Undo the maps in reverse order ({{ref:fig:ex-amc21}}). Reflection in $y=-x$ is $(x,y)\mapsto(-y,-x)$, which is its own inverse, so before it the point was $(-3,6)$. The turn about $Q=(1,5)$ is $\mathbf v\mapsto Q+R_{90^\circ}(\mathbf v-Q)$, so undo it with $R_{-90^\circ}$, which sends $(x,y)$ to $(y,-x)$:
$$\begin{aligned}(-3,6)-Q&=(-4,1),\\ R_{-90^\circ}(-4,1)&=(1,4),\\ P&=(1,4)+Q=(2,9).\end{aligned}$$
So $b-a=7$: (D). Going forward from $(2,9)$ gives $(-6,3)$, as a check.

{{fig:ex-amc21}}`
    },
    "ex-amc20": {
      kind: "example", slug: "2020-amc-10a-23",
      title: "Counting sequences with the determinant",
      solution: String.raw`All five maps fix the origin, so they are linear: $R_{90^\circ}$, $R_{180^\circ}$, $R_{270^\circ}$, $F_x=F_0$ and $F_y=F_{90^\circ}$ ({{ref:fig:ex-amc20}}). The triangle has sides $3$, $4$, $5$, so the only isometry that returns it to its position is the identity. We count sequences whose product is $I$. The determinant of the product is $(-1)^{\text{number of reflections}}$, which must be $1$, so there are $0$ or $2$ reflections.
- No reflections: three quarter-turn multiples adding to a multiple of $4$ quarter turns. From $\{1,2,3\}$ quarter turns, the sums divisible by $4$ come from $\{1,1,2\}$ and $\{3,3,2\}$, in $3$ orders each: $6$.
- Two reflections next to each other: $F_xF_x=F_yF_y=I$ and $F_xF_y=F_yF_x=R_{180^\circ}$ ({{ref:thm-refl}}). The product is $I$ only if the rotation is $R_{180^\circ}$ and the reflections differ: $2$ orders of the reflections, with the rotation first or last, for $4$ sequences.
- A rotation between two reflections: $F R F'=I$ means $R=FF'$, so again $R=R_{180^\circ}$ with $F\ne F'$: $2$ sequences.

In all, $6+4+2=12$: (A).

{{fig:ex-amc20}}`
    },
    "p-amc16": {
      kind: "practice", slug: "2016-amc-10a-16",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`The two steps are $F_0$ and then $R_{90^\circ}$, so the composite is $R_{90^\circ}F_0=\begin{pmatrix}0&-1\\1&0\end{pmatrix}\begin{pmatrix}1&0\\0&-1\end{pmatrix}=\begin{pmatrix}0&1\\1&0\end{pmatrix}$, the reflection in $y=x$ ($F_{45^\circ}$, by {{ref:thm-refl}}) ({{ref:fig:p-amc16}}). A reflection is its own inverse, so reflecting in $y=x$ returns the triangle: (D).

{{fig:p-amc16}}`
    },
    "p-amc04": {
      kind: "practice", slug: "2004-amc-12b-9",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`A clockwise quarter turn is $R_{-90^\circ}$: $(x,y)\mapsto(y,-x)$, so $B=(2,3)$ ({{ref:fig:p-amc04}}). Reflection in $y=x$ swaps the coordinates: $C=(3,2)$. (E).

{{fig:p-amc04}}`
    },
    "p-amc22": {
      kind: "practice", slug: "2022-amc-12b-5",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`A $270^\circ$ counterclockwise turn is $R_{-90^\circ}$: $(x,y)\mapsto(y,-x)$ ({{ref:fig:p-amc22}}). About $Q=(3,1)$: $(-1,-2)-Q=(-4,-3)$, which turns to $(-3,4)$, and adding $Q$ gives $(0,5)$: (B).

{{fig:p-amc22}}`
    },
    "p-tworefl": {
      kind: "practice",
      problem: String.raw`A point is reflected in the line through the origin at $20^\circ$ to the positive $x$-axis, and the image is reflected in the line through the origin at $50^\circ$. The result is a counterclockwise rotation about the origin through $\theta$, with $0^\circ\le\theta<360^\circ$. Find $\theta$ in degrees.`,
      answer: "60",
      solution: String.raw`The first reflection is applied first, so the composite is $F_{50^\circ}F_{20^\circ}=R_{2(50^\circ-20^\circ)}=R_{60^\circ}$ by {{ref:thm-refl}} ({{ref:fig:p-tworefl}}). In the other order it would be $R_{-60^\circ}$, a clockwise turn.

{{fig:p-tworefl}}`
    },
    "c-pow": {
      kind: "checkpoint",
      q: String.raw`Find the entry in the top right corner of $\begin{pmatrix}1&2\\0&1\end{pmatrix}^{10}$.`,
      answer: "20",
      solution: String.raw`$\begin{pmatrix}1&a\\0&1\end{pmatrix}\begin{pmatrix}1&b\\0&1\end{pmatrix}=\begin{pmatrix}1&a+b\\0&1\end{pmatrix}$: shears along the same line add their amounts. Ten shears by $2$ make a shear by $20$.`
    },
    "ex-ch": {
      kind: "example",
      title: "A power from the quadratic equation",
      problem: String.raw`Find $B^{10}$ for $B=\begin{pmatrix}3&-2\\1&0\end{pmatrix}$.`,
      solution: String.raw`Here $t=3$ and $\Delta=2$, so $p_{n+1}=3p_n-2p_{n-1}$ with $p_0=0$, $p_1=1$. The roots of $r^2-3r+2=0$ are $1$ and $2$, and $p_n=2^n-1$ fits both starting values. By {{ref:thm-ch}},
$$\begin{aligned}B^n&=(2^n-1)B-2(2^{n-1}-1)I\\&=(2^n-1)B+(2-2^n)I,\end{aligned}$$
so $B^{10}=1{,}023B-1{,}022I=\begin{pmatrix}2{,}047&-2{,}046\\1{,}023&-1{,}022\end{pmatrix}$. The matrix $B$ is the step of the recurrence $a_{n+1}=3a_n-2a_{n-1}$, whose characteristic equation is the same quadratic.`
    },
    "ex-amc08": {
      kind: "example", slug: "2008-amc-12a-25",
      title: "A turn and a stretch, many times",
      solution: String.raw`The step is $M=\begin{pmatrix}\sqrt3&-1\\1&\sqrt3\end{pmatrix}$, which is $2R_{30^\circ}$ since $\sqrt3+i=2(\cos30^\circ+i\sin30^\circ)$. So $(a_{100},b_{100})=M^{99}(a_1,b_1)$, and
$$(a_1,b_1)=M^{-99}(2,4)=2^{-99}R_{-2970^\circ}(2,4).$$
Now $-2{,}970^\circ=-8\cdot360^\circ-90^\circ$, and $R_{-90^\circ}(2,4)=(4,-2)$. So $(a_1,b_1)=2^{-99}(4,-2)$ and $a_1+b_1=2^{-99}\cdot2=\frac1{2^{98}}$: (D).`
    },
    "ex-walk": {
      kind: "example",
      title: "Walks in a small graph",
      problem: String.raw`In the graph of {{ref:fig:graph}}, how many walks of length $4$ start and end at vertex $1$? How many go from vertex $2$ to vertex $4$?`,
      solution: String.raw`Square the adjacency matrix, then square again:
$$\begin{aligned}A^2&=\begin{pmatrix}3&1&2&1\\1&2&1&2\\2&1&3&1\\1&2&1&2\end{pmatrix},\\ A^4&=\begin{pmatrix}15&9&14&9\\9&10&9&10\\14&9&15&9\\9&10&9&10\end{pmatrix}.\end{aligned}$$
By {{ref:thm-walk}} there are $15$ closed walks of length $4$ at vertex $1$ and $10$ walks of length $4$ from $2$ to $4$. The diagonal of $A^2$ gives the degrees, $3,2,3,2$, as it must: a closed walk of length $2$ goes out along an edge and comes straight back. Computing $A^4$ as $(A^2)^2$ takes two products instead of three.`
    },
    "p-col15": {
      kind: "practice", slug: "2015-columbus-state-tournament-46",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`By {{ref:thm-fib}} with $n=2015$, $F_{2016}F_{2014}-F_{2015}^2=(-1)^{2015}=-1$: (B).`
    },
    "p-fib": {
      kind: "practice",
      problem: String.raw`Given $F_9=34$, $F_{10}=55$ and $F_{11}=89$, find $F_{20}$.`,
      answer: "6765",
      solution: String.raw`By {{ref:thm-fib}} with $m=n=10$, $F_{20}=F_{11}F_{10}+F_{10}F_9=55(89+34)=6{,}765$.`
    },
    "p-k3": {
      kind: "practice",
      problem: String.raw`Three vertices are joined in pairs to form a triangle. How many walks of length $6$ start and end at the same given vertex?`,
      hints: [String.raw`How is the adjacency matrix related to the matrix $J$ of all ones, and what is $J^2$?`],
      answer: "22",
      solution: String.raw`$J^2=3J$, so $A^2=J^2-2J+I=J+I=A+2I$. Then $A^3=A^2+2A=3A+2I$, $A^6=(A^3)^2=9A^2+12A+4I=21A+22I$. The diagonal entry of $A$ is $0$, so the answer is $22$.`
    },
    "p-pow2": {
      kind: "practice",
      problem: String.raw`Find the entry in the top left corner of $\begin{pmatrix}2&1\\1&2\end{pmatrix}^5$.`,
      answer: "122",
      solution: String.raw`By the fixed directions in this section, $A^5\mathbf e_1=\frac12(3^5+1,\,3^5-1)=(122,121)$, the first column of $A^5$. The top left entry is $122$. By {{ref:thm-ch}} instead: $t=4$, $\Delta=3$, $p_n=\frac{3^n-1}2$, and $A^5=121A-3\cdot40I$, whose corner is $242-120=122$.`
    },
    "c-rank": {
      kind: "checkpoint",
      q: String.raw`The system $x+2y+3z=1$, $2x+4y+6z=2$, $x+z=0$ has infinitely many solutions. How many free parameters describe them?`,
      answer: "1",
      solution: String.raw`The second equation is twice the first, so elimination turns it into $0=0$. The rows $(1,2,3\,|\,1)$ and $(1,0,1\,|\,0)$ remain, with two pivots: $r=2$, and $3-2=1$ parameter. Taking $z=t$: $x=-t$ and $y=\frac{1+t-3t}2=\frac12-t$.`
    },
    "ex-param": {
      kind: "example",
      title: "A system with a parameter",
      problem: String.raw`For which $k$ and $m$ does the system $x+y+z=1$, $x+2y+3z=2$, $x+3y+kz=m$ have no solution, exactly one, or infinitely many? Describe the solutions when there are infinitely many.`,
      solution: String.raw`Subtract row $1$ from rows $2$ and $3$, then twice the new row $2$ from row $3$:
$$\left(\begin{array}{ccc|c}1&1&1&1\\0&1&2&1\\0&0&k-5&m-3\end{array}\right).$$
If $k\ne5$ there are three pivots: exactly one solution. If $k=5$ and $m\ne3$, the last row reads $0=m-3\ne0$: no solution. If $k=5$ and $m=3$, the last row is $0=0$, $z=t$ is free, and back-substitution gives $y=1-2t$ and $x=1-y-z=t$. The solutions $(t,\,1-2t,\,t)$ form a line in space.`
    },
    "ex-ahsme73": {
      kind: "example", slug: "1973-ahsme-10",
      title: "Adding the equations finds the bad value",
      solution: String.raw`Adding the three equations gives $(n+1)(x+y+z)=3$. If $n=-1$ this reads $0=3$, so there is no solution. If $n\ne-1$, then $x=y=z=\frac1{n+1}$ satisfies every equation, since $\frac{n}{n+1}+\frac1{n+1}=1$. So the answer is $n=-1$: (A). (The determinant of the system is $n^3+1$, which for real $n$ is $0$ only at $n=-1$.)`
    },
    "ex-hmmt02": {
      kind: "example", slug: "2002-hmmt-february-algebra-7",
      title: "One sum unlocks the system",
      solution: String.raw`Let $S=x+y+z+w$. The equations say $S+x=1$, $S+2y=2$, $S+3z=3$ and $S+4w=25$, so
$$x=1-S,\quad y=\tfrac{2-S}2,\quad z=\tfrac{3-S}3,\quad w=\tfrac{25-S}4.$$
Adding these four gives $S=3+\frac{25}4-S\left(1+\frac12+\frac13+\frac14\right)$, so $\frac{37}{12}S=\frac{37}4$ and $S=3$. Then $w=\frac{22}4=\frac{11}2$. Full elimination on a $4\times4$ system would also work, but each equation is $S$ plus one more term, and that structure gives a shorter route.`
    },
    "p-target": {
      kind: "practice",
      problem: String.raw`Real numbers satisfy $x+2y+3z=14$ and $2x+3y+z=11$. Find $x+y-2z$.`,
      answer: "-3",
      solution: String.raw`Look for $\alpha$ and $\beta$ with $\alpha(1,2,3)+\beta(2,3,1)=(1,1,-2)$. The first two coordinates give $\alpha+2\beta=1$ and $2\alpha+3\beta=1$, so $\beta=1$ and $\alpha=-1$, and the third agrees: $-3+1=-2$. So $x+y-2z=-14+11=-3$, although the system has infinitely many solutions.`
    },
    "p-infa": {
      kind: "practice",
      problem: String.raw`For which $a$ does the system $x+y+z=2$, $x-y+2z=1$, $2x+az=3$ have infinitely many solutions?`,
      answer: "3",
      solution: String.raw`Adding the first two equations gives $2x+3z=3$, and subtracting this from the third gives $(a-3)z=0$. If $a\ne3$, then $z=0$, $x=\frac32$ and $y=\frac12$: one solution. If $a=3$, the third equation is the sum of the first two, so it adds nothing, and two equations in three unknowns leave one free parameter: infinitely many. So $a=3$.`
    },
    "p-amc00": {
      kind: "practice", slug: "2000-amc-10-22",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let there be $n$ people, with $M$ ounces of milk and $C$ of coffee in all. Then $M+C=8n$ and Angela's cup gives $\frac M4+\frac C6=8$, that is $3M+2C=96$. Subtracting twice the first, $M=96-16n$, and $C=8n-M=24n-96$. Angela drank some coffee and some milk, so $\frac M4<8$ and $\frac C6<8$. The first gives $96-16n<32$, so $n>4$, and the second gives $24n-96<48$, so $n<6$. So $n=5$: (C).`
    },
    "c-det3": {
      kind: "checkpoint",
      q: String.raw`Find $\det\begin{pmatrix}1&2&3\\0&4&5\\0&0&6\end{pmatrix}$.`,
      answer: "24",
      solution: String.raw`Expand down the first column: only the top entry is nonzero, so the determinant is $1\cdot\begin{vmatrix}4&5\\0&6\end{vmatrix}=24$, the product of the diagonal. The same holds for every matrix with zeros below the diagonal, which is why elimination is a way to compute determinants.`
    },
    "ex-col06": {
      kind: "example", slug: "2006-columbus-state-tournament-50",
      title: "Row operations on a determinant",
      solution: String.raw`The columns of $B$ are the rows of $A$, in the order (third, first, second), multiplied by $4$, $2$ and $-1$. By {{ref:thm-rowops}}, the transpose does not change the determinant, each factor comes out, and putting the rows back in order takes two swaps, which cancel in sign:
$$\det B=4\cdot2\cdot(-1)\cdot\det A=-8\cdot2=-16:$$
(D).`
    },
    "ex-utah09": {
      kind: "example", slug: "2009-utah-state-math-contest-senior-18",
      title: "When a 3×3 matrix has no inverse",
      solution: String.raw`$A^{-1}$ fails to exist exactly when $\det A=0$. Expand down the first column, whose middle entry is $0$:
$$\begin{aligned}\det A&=x\begin{vmatrix}1&x\\0&x\end{vmatrix}+2\begin{vmatrix}5&12\\1&x\end{vmatrix}\\&=x^2+2(5x-12)=x^2+10x-24.\end{aligned}$$
Its roots, $2$ and $-12$, are real, and their sum is $-10$: (e).`
    },
    "ex-smt24": {
      kind: "example", slug: "2024-smt-algebra-6",
      title: "Turning one hyperbola onto another",
      solution: String.raw`The turn sends the point $\mathbf p$ to $R_\theta\mathbf p$, so the image of the curve $g=a$ is the set of points $\mathbf q=(X,Y)$ with $g(R_{-\theta}\mathbf q)=a$. Here $R_{-\theta}\mathbf q=(X\cos\theta+Y\sin\theta,\;-X\sin\theta+Y\cos\theta)$, and squaring out,
$$g(R_{-\theta}\mathbf q)=(X^2-Y^2)\cos2\theta+2XY\sin2\theta.$$
For the image to be a curve $XY=b$ we need $\cos2\theta=0$, and then the equation reads $XY=\frac a{2\sin2\theta}$, so $b=\frac a{2\sin2\theta}$. Therefore
$$\frac a{b\tan\theta}=\frac{2\sin2\theta}{\tan\theta}=4\cos^2\theta=2,$$
since $\cos^2\theta=\frac12$ when $\cos2\theta=0$.`
    },
    "p-col53": {
      kind: "practice", slug: "2006-columbus-state-tournament-53",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Call the rows of $A$ $\mathbf r_1$, $\mathbf r_2$, $\mathbf r_3$. The rows of $B$ are $\mathbf r_2+\mathbf r_3$, $\mathbf r_1+\mathbf r_3$, $\mathbf r_1+\mathbf r_2$. Adding rows $2$ and $3$ to row $1$ makes it $2\mathbf s$, with $\mathbf s=\mathbf r_1+\mathbf r_2+\mathbf r_3$; take out the factor $2$. Subtracting $\mathbf s$ from rows $2$ and $3$ leaves $-\mathbf r_2$ and $-\mathbf r_3$, and the two signs cancel. Adding these back to row $1$ leaves $\mathbf r_1$. None of these steps changes the determinant except the factor $2$, so $\det B=2\det A=12$: (C).`
    },
    "p-homog": {
      kind: "practice",
      problem: String.raw`The system $x+ky+z=0$, $kx+y+z=0$, $x+y+kz=0$ has a solution other than $x=y=z=0$. Find the sum of all possible values of $k$.`,
      answer: "-1",
      solution: String.raw`The constants are all $0$, so a nonzero solution exists exactly when the solution is not unique, that is, when the determinant is $0$. Expanding along the first row,
$$\begin{aligned}\det&=1\cdot(k-1)-k(k^2-1)+1\cdot(k-1)\\&=(k-1)(2-k^2-k)=-(k-1)^2(k+2).\end{aligned}$$
So $k=1$ or $k=-2$, and their sum is $-1$. For $k=1$ all three equations are $x+y+z=0$; for $k=-2$, $(1,1,1)$ is a solution.`
    },
    "p-lehigh17": {
      kind: "practice", slug: "2017-lehigh-math-contest-38",
      answer: "sqrt(5)", prompt: "Enter the exact value.",
      solution: String.raw`Write $(x,y)=(\cos\varphi,\sin\varphi)$. By the double-angle formulas (A2.17.1), $x^2-y^2=\cos2\varphi$ and $4xy=2\sin2\varphi$, so the expression is $\cos2\varphi+2\sin2\varphi$, whose largest value is $\sqrt{1^2+2^2}=\sqrt5$ (A2.17.6). In turned axes with $\tan2\theta=\frac4{1-(-1)}=2$, the expression becomes $\sqrt5X^2-\sqrt5Y^2$, and the maximum on the unit circle is the coefficient $\sqrt5$, at $(X,Y)=(1,0)$.`
    },
    "r-amc19": {
      kind: "practice", slug: "2019-amc-12b-3",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Both $A'=-A$ and $B'=-B$, so the map $\mathbf v\mapsto-\mathbf v=R_{180^\circ}\mathbf v$ works: (E) ({{ref:fig:r-amc19}}). A reflection in an axis changes only one coordinate's sign, and a quarter turn would send $(-2,1)$ to $(-1,-2)$.

{{fig:r-amc19}}`
    },
    "r-amc08b": {
      kind: "practice", slug: "2008-amc-10b-14",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`$A=(5,\,5\tan30^\circ)=\left(5,\frac5{\sqrt3}\right)$ ({{ref:fig:r-amc08b}}). A quarter turn sends $(x,y)$ to $(-y,x)$, so the image is $\left(-\frac5{\sqrt3},5\right)=\left(-\frac53\sqrt3,5\right)$: (B).

{{fig:r-amc08b}}`
    },
    "r-ahsme50": {
      kind: "practice", slug: "1950-ahsme-14",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`The determinant is $2\cdot6-(-3)(-4)=0$, so the lines are parallel or equal. $-\frac12$ times the second equation is $2x-3y=-\frac92$, while the first says $2x-3y=8$: no solution. (D).`
    },
    "r-amc14": {
      kind: "practice", slug: "2014-amc-10a-18",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let one side be $\mathbf u=(a,b)$; the next side is the quarter turn $(-b,a)$, so the vertices are $P$, $P+(a,b)$, $P+(a-b,a+b)$, $P+(-b,a)$ ({{ref:fig:r-amc14}}). Their $y$-coordinates are $p$, $p+b$, $p+a+b$, $p+a$. With $p$ the smallest, $\{a,b,a+b\}=\{1,4,5\}$, so $\{a,b\}=\{1,4\}$ and the area is $a^2+b^2=17$: (B).

{{fig:r-amc14}}`
    },
    "r-hmmt18": {
      kind: "practice", slug: "2018-hmmt-november-general-3",
      hints: [String.raw`The diagonals of a square bisect each other. What does that say about the $x$-coordinates of opposite vertices?`, String.raw`One diagonal is the other turned through $90^\circ$. How are their horizontal and vertical components related?`],
      answer: "1168", prompt: "Enter the integer answer.",
      solution: String.raw`The diagonals share a midpoint, so the two pairs of opposite vertices have equal sums of $x$-coordinates ({{ref:fig:r-hmmt18}}). The fourth coordinate is therefore $0+2-18=-16$, $0+18-2=16$ or $2+18-0=20$. One diagonal is the other turned through $90^\circ$, so the horizontal component of one is the vertical component of the other, up to sign. A diagonal $\mathbf d$ then has components equal to the two horizontal spans, and the area is $\frac12|\mathbf d|^2$:
- $\{0,2,16,18\}$, diagonals $0$–$18$ and $2$–$16$: $\frac12(18^2+14^2)=260$;
- $\{-16,0,2,18\}$, diagonals $-16$–$18$ and $0$–$2$: $\frac12(34^2+2^2)=580$;
- $\{0,2,18,20\}$, diagonals $0$–$20$ and $2$–$18$: $\frac12(20^2+16^2)=328$.

The sum is $260+580+328=1{,}168$.

{{fig:r-hmmt18}}`
    },
    "r-aime07": {
      kind: "practice", slug: "2007-aime-ii-4",
      answer: "450", prompt: "Enter the integer answer.",
      solution: String.raw`Let a widget take $u$ worker-hours and a whoosit $v$. Then $300u+200v=100$ and $240u+300v=120$, that is $3u+2v=1$ and $4u+5v=2$. The determinant is $15-8=7$, and Cramer's rule gives $u=\frac{5-4}7=\frac17$ and $v=\frac{6-4}7=\frac27$. Finally $150\cdot\frac17+m\cdot\frac27=150$, so $m=450$.`
    },
    "r-detinv": {
      kind: "practice",
      problem: String.raw`A $2\times2$ matrix $A$ has $\det A=2$. Find $\det\left(3A^{-1}\right)$.`,
      answer: "9/2",
      solution: String.raw`$\det(A^{-1})=\frac1{\det A}=\frac12$ by {{ref:thm-detprod}}, and the factor $3$ multiplies two columns: $\det(3A^{-1})=9\cdot\frac12=\frac92$.`
    },
    "r-rot": {
      kind: "practice",
      problem: String.raw`Let $R$ be the rotation matrix through $60^\circ$. Find the entry in the top left corner of $R^{2026}$.`,
      answer: "-1/2",
      solution: String.raw`$R^{2026}=R_{2026\cdot60^\circ}$, and $R^6=R_{360^\circ}=I$. Since $2026=6\cdot337+4$, $R^{2026}=R_{240^\circ}$, whose corner entry is $\cos240^\circ=-\frac12$.`
    },
    "r-k4": {
      kind: "practice",
      problem: String.raw`Four vertices are joined in all six pairs. How many walks of length $3$ go from one given vertex to a different given vertex?`,
      answer: "7",
      solution: String.raw`The adjacency matrix is $A=J-I$, where $J$ has every entry $1$, and $J^2=4J$. Then $A^2=4J-2J+I=2J+I$ and $A^3=(J-I)(2J+I)=8J+J-2J-I=7J-I$. Off the diagonal the entry is $7$. Directly: if the first step goes to the end vertex, the second goes to any of the other $3$ vertices and the third comes back, $3$ walks; if it goes to one of the other $2$ vertices, the second goes to one of the $2$ vertices that are neither that one nor the end, $4$ walks.`
    },
    "r-fib2": {
      kind: "practice",
      problem: String.raw`Given $F_{15}=610$ and $F_{16}=987$, find $\dfrac{F_{30}}{F_{15}}$.`,
      answer: "1364",
      solution: String.raw`By {{ref:thm-fib}} with $m=n=15$, $F_{30}=F_{16}F_{15}+F_{15}F_{14}$, so $\frac{F_{30}}{F_{15}}=F_{16}+F_{14}$. Here $F_{14}=F_{16}-F_{15}=377$, and the answer is $987+377=1{,}364$.`
    },
    "r-ellipse": {
      kind: "practice",
      problem: String.raw`Find the area enclosed by the curve $5x^2+6xy+5y^2=8$.`,
      hints: [String.raw`Which turn of the axes removes the $xy$ term, and what does the curve become?`],
      answer: "2pi",
      solution: String.raw`Turn the axes through $45^\circ$: $x=\frac{X-Y}{\sqrt2}$, $y=\frac{X+Y}{\sqrt2}$ ({{ref:fig:r-ellipse}}). Then $x^2+y^2=X^2+Y^2$ and $xy=\frac{X^2-Y^2}2$, so the curve is $8X^2+2Y^2=8$, or $X^2+\frac{Y^2}4=1$. A turn keeps areas ($\det R_\theta=1$), and by {{ref:ex-ellipse}} this ellipse, with semi-axes $1$ and $2$, encloses $2\pi$.

{{fig:r-ellipse}}`
    },
    "r-vdm": {
      kind: "practice",
      problem: String.raw`Find $\det\begin{pmatrix}1&1&1\\1&2&4\\1&3&9\end{pmatrix}$.`,
      answer: "2",
      solution: String.raw`Subtract row $1$ from rows $2$ and $3$, which does not change the determinant: the rows become $(1,1,1)$, $(0,1,3)$, $(0,2,8)$. Expanding down the first column, the determinant is $1\cdot\begin{vmatrix}1&3\\2&8\end{vmatrix}=8-6=2$. (In general the determinant with rows $(1,a,a^2)$, $(1,b,b^2)$, $(1,c,c^2)$ is $(b-a)(c-a)(c-b)$, here $1\cdot2\cdot1$.)`
    },
    "rp-invol": {
      kind: "practice", proof: true,
      problem: String.raw`Let $A$ be a $2\times2$ matrix with $A^2=I$ but $A\ne I$ and $A\ne-I$. Prove that the trace of $A$ is $0$ and $\det A=-1$.`,
      solution: String.raw`By {{ref:thm-ch}}, $A^2=tA-\Delta I$, so $I=tA-\Delta I$, that is $tA=(1+\Delta)I$. If $t\ne0$, then $A=\frac{1+\Delta}tI$ is a multiple $kI$ of $I$, and $A^2=k^2I=I$ gives $k=\pm1$, which is excluded. So $t=0$, and then $(1+\Delta)I=O$ gives $\Delta=-1$. $\square$ (Reflections are examples, by {{ref:thm-refl}}.)`
    },
    "rp-center": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that a $2\times2$ matrix that commutes with every $2\times2$ matrix is a multiple of $I$.`,
      hints: [String.raw`Which simple matrices, with a single nonzero entry, would force the entries of $A$ by commuting with it?`],
      solution: String.raw`Let $A=\begin{pmatrix}a&b\\c&d\end{pmatrix}$ and $E=\begin{pmatrix}1&0\\0&0\end{pmatrix}$. Then $AE=\begin{pmatrix}a&0\\c&0\end{pmatrix}$ and $EA=\begin{pmatrix}a&b\\0&0\end{pmatrix}$, so $AE=EA$ forces $b=c=0$. With $N=\begin{pmatrix}0&1\\0&0\end{pmatrix}$, $AN=\begin{pmatrix}0&a\\0&0\end{pmatrix}$ and $NA=\begin{pmatrix}0&d\\0&0\end{pmatrix}$, so $a=d$. Hence $A=aI$. Conversely every $aI$ commutes with every matrix. $\square$`
    },
    "ch-amc22": {
      kind: "practice", slug: "2022-amc-10b-18",
      hints: [String.raw`Is it easier to count the systems with only the zero solution? When do three rows, as vectors, give only that?`, String.raw`Once two different nonzero rows are chosen, which vectors with entries $0$ and $1$ lie in the plane they span?`],
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`A nonzero solution exists exactly when the three rows, as vectors in space, lie in a plane through the origin or on a line (A2.21.6). Count the other systems. The first row is any of the $7$ nonzero vectors, and the second is any of the $6$ others. The two span a plane, and the third row must avoid the $0$–$1$ vectors in it: $\mathbf 0$, the two rows, and in most cases exactly one more. If the rows have disjoint supports (the positions of their ones), the fourth is their sum; if one support contains the other, it is their difference. Only when both rows have two ones and share one position, such as $(1,1,0)$ and $(0,1,1)$, is there no fourth vector: then $\alpha\mathbf r_1+\beta\mathbf r_2$ has entries $\alpha$, $\alpha+\beta$, $\beta$, which are $0$ or $1$ only for the three obvious choices. There are $6$ such ordered pairs and $42-6=36$ others, so
$$6\cdot(8-3)+36\cdot(8-4)=30+144=174$$
systems have only the zero solution, and $2^9-174=338$ have another: (B).`
    },
    "ch-aime11": {
      kind: "practice", slug: "2011-aime-ii-11",
      hints: [String.raw`What does $D_n$ become when expanded along its first row? Look at the first column of the second minor.`, String.raw`What recurrence links $D_n$ to $D_{n-1}$ and $D_{n-2}$, and what closed form does it have?`],
      answer: "73", prompt: "Enter the integer answer.",
      solution: String.raw`Expanding along the first row, $D_n=10D_{n-1}-3C$, where $C$ is the determinant left after deleting row $1$ and column $2$. Its first column is $3,0,0,\dots$, so $C=3D_{n-2}$. Hence $D_n=10D_{n-1}-9D_{n-2}$, with $D_1=10$ and $D_2=100-9=91$. The characteristic roots are $1$ and $9$, and $D_n=\frac{9^{n+1}-1}8$ fits both starting values. So $8D_n+1=9^{n+1}$, and
$$\sum_{n\ge1}\frac1{9^{n+1}}=\frac{1/81}{1-1/9}=\frac1{72}.$$
The answer is $1+72=73$.`
    },
    "ch-pumac20": {
      kind: "practice", slug: "2020-pumac-division-a-algebra-1",
      hints: [String.raw`When two functions of the form $\frac{px+q}{rx+s}$ are composed, how are the new coefficients related to the old ones?`, String.raw`For which matrices $M$ does $M^3$ give the identity function? How can $M^3$ be written with $M$ and $I$ alone?`],
      answer: "7", prompt: "Enter the integer answer.",
      solution: String.raw`Substituting $\frac{p'x+q'}{r'x+s'}$ into $\frac{px+q}{rx+s}$ and clearing the inner denominator gives $\frac{(pp'+qr')x+(pq'+qs')}{(rp'+sr')x+(rq'+ss')}$, whose coefficients are those of $\begin{pmatrix}p&q\\r&s\end{pmatrix}\begin{pmatrix}p'&q'\\r'&s'\end{pmatrix}$. So $f^3$ comes from $M^3$ with $M=\begin{pmatrix}1&a\\1&b\end{pmatrix}$, and $f^3(x)=x$ for all $x$ exactly when $M^3$ is a nonzero multiple of $I$. By {{ref:thm-ch}}, with $t=1+b$ and $\Delta=b-a$,
$$M^3=(t^2-\Delta)M-t\Delta I.$$
$M$ is not a multiple of $I$ (its lower left entry is $1$), so we need $t^2=\Delta$: $(1+b)^2=b-a$, that is $a=-b^2-b-1=-\left(b+\frac12\right)^2-\frac34$. The maximum is $a=-\frac34$ at $b=-\frac12$, where $M^3=-t\Delta I=-\frac18I\ne O$. So $|p|+|q|=3+4=7$.`
    },
    "ch-aime20": {
      kind: "practice", slug: "2020-aime-i-8",
      hints: [String.raw`How is each day's walk related to the walk of the day before? Which matrix does that?`, String.raw`The total walk is $(I+M+M^2+\cdots)\mathbf w_1$. What is this sum, if $M^n\to O$?`],
      answer: "103", prompt: "Enter the integer answer.",
      solution: String.raw`Day $n$'s walk is $\mathbf w_n=M^{n-1}\mathbf w_1$ with $\mathbf w_1=(5,0)$ and $M=\frac12R_{60^\circ}$ ({{ref:fig:ch-aime20}}). The partial sums satisfy $(I-M)(I+M+\cdots+M^{n-1})=I-M^n$, and $M^n=2^{-n}R_{60n^\circ}$ tends to $O$, so $P=(I-M)^{-1}\mathbf w_1$. Here
$$I-M=\begin{pmatrix}\frac34&\frac{\sqrt3}4\\-\frac{\sqrt3}4&\frac34\end{pmatrix},$$
$$\det(I-M)=\tfrac9{16}+\tfrac3{16}=\tfrac34.$$
$I-M$ is $\sqrt{3/4}$ times a rotation, so $|(I-M)^{-1}\mathbf w_1|^2=\frac{|\mathbf w_1|^2}{3/4}=\frac{100}3$. So $OP^2=\frac{100}3$ and $m+n=103$. This is the complex geometric series $5\sum\left(\frac12e^{i\pi/3}\right)^k$ of Chapter A2.20, written with matrices.

{{fig:ch-aime20}}`
    },
    "ch-pell": {
      kind: "practice", proof: true,
      problem: String.raw`Let $a_0=1$, $b_0=0$, and $a_{n+1}=a_n+2b_n$, $b_{n+1}=a_n+b_n$. Prove that $a_n^2-2b_n^2=(-1)^n$ for every $n\ge0$.`,
      hints: [String.raw`Which matrix $M$ takes $(a_n,b_n)$ to $(a_{n+1},b_{n+1})$? Is there a matrix built from $a_n$ and $b_n$, with determinant $a_n^2-2b_n^2$, that could equal $M^n$?`],
      solution: String.raw`Let $M=\begin{pmatrix}1&2\\1&1\end{pmatrix}$, so $(a_{n+1},b_{n+1})=M(a_n,b_n)$. We claim $M^n=\begin{pmatrix}a_n&2b_n\\b_n&a_n\end{pmatrix}$. This holds for $n=0$. If it holds for $n$, then
$$\begin{aligned}M^{n+1}=MM^n&=\begin{pmatrix}a_n+2b_n&2b_n+2a_n\\a_n+b_n&2b_n+a_n\end{pmatrix}\\&=\begin{pmatrix}a_{n+1}&2b_{n+1}\\b_{n+1}&a_{n+1}\end{pmatrix}.\end{aligned}$$
Taking determinants, $a_n^2-2b_n^2=\det(M^n)=(\det M)^n=(-1)^n$ by {{ref:thm-detprod}}. $\square$ (So $\frac{a_n}{b_n}$, namely $1,\frac32,\frac75,\frac{17}{12},\dots$, are fractions whose squares are within $\frac1{b_n^2}$ of $2$.)`
    }
  },
  review: { title: "Review Problems", items: ["r-amc19", "r-amc08b", "r-ahsme50", "r-amc14", "r-aime07", "r-detinv", "r-rot", "r-k4", "r-fib2", "r-vdm", "r-ellipse", "r-hmmt18", "rp-invol", "rp-center"] },
  challenge: { title: "Challenge Problems", items: ["ch-pumac20", "ch-aime20", "ch-aime11", "ch-pell"] },
  marks: { hard: ["ch-aime11"] }
};
