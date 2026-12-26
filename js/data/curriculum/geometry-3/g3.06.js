// Geometry III · curriculum/packets/G3.6.md and tools/curriculum/verify/g3_06.py
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["geometry-3/G3.6"] = {
  title: "Advanced Coordinate Geometry, Loci and Conics",
  opening: {
    body: String.raw`For each $t$ with $-1\le t\le1$, draw the line
$$y=2t^2x-t^4.$$
Each of these lines touches the parabola $y=x^2$, at the point $(t^2,t^4)$. Which of them pass through the point $H=(\tfrac12,0)$?

{{fig:open}}

Substituting $x=\tfrac12$ and $y=0$ gives $t^2-t^4=0$, so $t=0$, $t=1$ or $t=-1$. Before reading on, decide what that tells you.

{{item:c-open}}

The equation had three roots, but the question was about lines, and $t=1$ and $t=-1$ name the same line. In coordinate geometry the last step of a computation is often an equation in some parameter. The roots of that equation are not yet the answer. Each root has to be turned back into a configuration, and then we ask which configurations are real, which are allowed by the restrictions, and which are the same configuration counted twice.

This chapter is about that step. It also collects the tools that make the equations short in the first place: coordinates chosen to remove a constraint, the polar line of a point, the cross ratio that survives a projection, and linear combinations that split two curves into lines.

### From Geometry II to Geometry III

Geometry II wrote lines, circles and conics as equations (G2.6, G2.9), tested tangency with a double root (G2.9.5), traced curves given by parameters and found envelopes of families of lines (G2.10), and used polar coordinates (G2.11). Chapter G3.5 showed how a correct-looking branch of a computation can fail to be a configuration. Here those habits meet: we choose the coordinates, reduce the problem to an equation, and then count exactly which configurations the equation describes.

### What you need

- Equations of lines and circles, distance formulas and reflections in a line (G2.6.1–4).
- Parabolas, ellipses and hyperbolas from their focal definitions, and rotated conics (G2.9.1–4, G2.9.7).
- Tangency by a double root, and intersections of conics (G2.9.5).
- Parametric curves, restrictions on a parameter, and families of lines with their envelopes (G2.10.1–6).
- Polar coordinates (G2.11.1–4).
- Rotations and reflections as maps of the plane (G2.12.2), and the determinant as signed area (G2.13.4).
- Signed ratios on a line (G3.2.1) and the ratio lemma for a cevian (G3.5.3).`
  },
  sections: {
    "G3.6.1": {
      body: String.raw`A good coordinate system makes one constraint disappear. A translation moves the origin to a center and removes the first-degree terms. A rotation lines the axes up with the axes of a conic and removes the $xy$ term. A stretch along one axis turns an ellipse into a circle. The first two keep every length and angle. The third does not, so before stretching we must know which quantities the question depends on.

### Rotating the axes

Turn the axes through an angle $\theta$. A point with new coordinates $(u,v)$ has old coordinates
$$x=u\cos\theta-v\sin\theta,\qquad y=u\sin\theta+v\cos\theta.$$
We substitute these into the equation. Nothing is memorized: the new coefficients come out of the substitution.

:::theorem rotate | Turning the axes | rotation of axes
Substituting the rotated coordinates into $Ax^2+Bxy+Cy^2$ gives $A'u^2+B'uv+C'v^2$ with
$$B'=B\cos2\theta-(A-C)\sin2\theta.$$
So a rotation with $\tan2\theta=\dfrac{B}{A-C}$, or $\theta=45^\circ$ when $A=C$, removes the mixed term. The quantity $B^2-4AC$ does not change.
:::

__Proof.__ The coefficient of $uv$ collects $2A\cos\theta(-\sin\theta)$ from $x^2$, $B(\cos^2\theta-\sin^2\theta)$ from $xy$ and $2C\sin\theta\cos\theta$ from $y^2$, which is the displayed formula. For the last claim, write the quadratic part as $\mathbf x^{T}M\mathbf x$ with $M=\begin{pmatrix}A&B/2\\B/2&C\end{pmatrix}$. The substitution $\mathbf x=R\mathbf u$ replaces $M$ by $R^{T}MR$, and $\det R=1$, so the determinant $AC-\tfrac14B^2$ is unchanged. $\square$

That is why the sign of $B^2-4AC$ decides between ellipse, parabola and hyperbola without any rotation (G2.9.7).

{{item:e-rotate}}

{{item:c-rotate}}

### Images of curves

To find the equation of the image of a curve under a motion $T$, do not push the curve forward. Pull the point back: a point $P$ lies on the image exactly when $T^{-1}(P)$ lies on the original curve. For a reflection, $T^{-1}=T$.

{{item:e-aime88}}

### Stretching

The map $(x,y)\mapsto(x/a,\,y/b)$ sends the ellipse $\tfrac{x^2}{a^2}+\tfrac{y^2}{b^2}=1$ to the unit circle. It sends lines to lines, keeps the midpoint of a segment and keeps tangency, and it multiplies every area by the same factor $\tfrac1{ab}$. It does not keep lengths, angles or perpendicularity. So a stretch is the right tool when the question is about areas, ratios along a line, incidence or tangency, and the wrong tool when it is about distances or angles.

{{item:e-maxtri}}

{{item:c-stretch}}

### Practice

{{item:p-orient}}

{{item:p-smt24}}

{{item:p-pumac20}}`
    },
    "G3.6.2": {
      body: String.raw`For the parabola $y=x^2$, tangency needs no calculus. A line $y=mx+c$ meets the parabola where $x^2-mx-c=0$, and it touches the parabola when this quadratic has a double root.

:::theorem parabtangent | Tangents to $y=x^2$ | ; tangent to a parabola
A line $y=mx+c$ is tangent to $y=x^2$ exactly when $m^2+4c=0$, and then it touches at $x=\tfrac m2$. The tangent at $(s,s^2)$ is
$$y=2sx-s^2.$$
A vertical line meets the parabola once but is not tangent.
:::

__Proof.__ The discriminant of $x^2-mx-c$ is $m^2+4c$. When it is zero the double root is $\tfrac m2$, and with $m=2s$ we get $c=-s^2$. A vertical line $x=k$ cannot be written as $y=mx+c$: substituting $x=k$ leaves no quadratic in $x$, so the double-root test does not apply, and the line crosses from one side of the curve to the other. $\square$

The tangent at $(s,s^2)$ passes through a point $(u,v)$ exactly when $v=2su-s^2$, that is, when
$$s^2-2us+v=0.$$
This is the equation of contact. Read it as a quadratic in $s$, and its roots are the contact points of the tangents through $(u,v)$.

:::theorem contact | The chord of contact | ; chord of contact
Let $P=(u,v)$.
1. If $v<u^2$, exactly two tangents of $y=x^2$ pass through $P$, and their contact points lie on the line $y=2ux-v$.
2. If $v=u^2$, the only tangent through $P$ is the tangent at $P$, which is the line $y=2ux-v$.
3. If $v>u^2$, no tangent passes through $P$, and the line $y=2ux-v$ misses the parabola.

Conversely, if a line $y=mx-c$ crosses the parabola at two points, the tangents at those points meet at $(\tfrac m2,c)$.
:::

__Proof.__ The equation of contact has discriminant $4(u^2-v)$, which gives the three cases. In the first case let the roots be $s$ and $t$. Then $s+t=2u$ and $st=v$. The line through $(s,s^2)$ and $(t,t^2)$ has slope $\tfrac{t^2-s^2}{t-s}=s+t$, and it is $y=(s+t)x-st$, which is $y=2ux-v$. In the third case, $y=2ux-v$ meets the parabola where $x^2-2ux+v=0$, which has no real root.

For the converse, the line meets the parabola where $x^2-mx+c=0$. Its two roots $s$ and $t$ have $s+t=m$ and $st=c$, and the tangents $y=2sx-s^2$ and $y=2tx-t^2$ meet at $x=\tfrac{s+t}2$, $y=st$. $\square$

{{item:e-chord}}

{{item:c-chord}}

{{item:c-vertical}}

### Normals without calculus

The same double-root test works for a circle centered on the axis of the parabola. Substituting $x^2=y$ into $x^2+(y-a)^2=r^2$ gives a quadratic in $y$. Each positive root $y$ gives the two points $(\pm\sqrt y,y)$, so a double root in $y$ means the circle touches the parabola at two points symmetric in the axis, and the radius to each point is normal to the curve.

{{item:e-smt22}}

### Practice

{{item:p-umd04}}

{{item:p-normal}}

{{item:p-perp}}`
    },
    "G3.6.3": {
      body: String.raw`Two tangents to a circle meet at a point $P$. To find $P$ from the chord joining the contacts, or the chord from $P$, we do not need the contact points at all.

The tangent to $x^2+y^2=r^2$ at the point $(p,q)$ of the circle is $px+qy=r^2$, because the radius to $(p,q)$ is perpendicular to the tangent (G2.6.4).

:::theorem polar | The polar of a point | ; polar
For the circle $x^2+y^2=r^2$ and a point $P=(u,v)$ other than the center, the __polar__ of $P$ is the line
$$ux+vy=r^2.$$
1. If $P$ is outside the circle, the polar is the chord of contact of the two tangents from $P$.
2. If $P$ is on the circle, the polar is the tangent at $P$.
3. If $P$ is inside the circle, the polar misses the circle and no tangent passes through $P$.

A point $Q$ lies on the polar of $P$ exactly when $P$ lies on the polar of $Q$. The center has no polar.
:::

__Proof.__ Let the tangents from $P$ touch at $S=(p_1,q_1)$ and $T=(p_2,q_2)$. The tangent at $S$ passes through $P$, so $up_1+vq_1=r^2$, and likewise $up_2+vq_2=r^2$. Both $S$ and $T$ satisfy $ux+vy=r^2$, so this is the line $ST$. The polar is at distance $\tfrac{r^2}{OP}$ from $O$, which is less than $r$, equal to $r$ or greater than $r$ as $P$ is outside, on or inside the circle. That gives the three cases. The condition for $Q=(u',v')$ to lie on the polar of $P$ is $uu'+vv'=r^2$, which is symmetric in $P$ and $Q$. For the center the equation reads $0=r^2$, which no point satisfies. $\square$

The symmetry is called __reciprocity__, and it is the useful half of the theorem. If $P$ moves along a line $\ell$, all the polars of $P$ pass through one point, the __pole__ of $\ell$.

{{item:e-pole}}

{{item:e-lehigh06}}

{{item:c-center}}

{{item:c-inside}}

{{item:c-tangent}}

### Polars for an ellipse

The stretch $x=aX$, $y=bY$ sends the unit circle $X^2+Y^2=1$ to the ellipse $\tfrac{x^2}{a^2}+\tfrac{y^2}{b^2}=1$. It sends lines to lines and tangents to tangents, so it sends the polar of a point for the circle to the polar of its image for the ellipse.

:::theorem ellpolar | The polar for an ellipse | ; polar of an ellipse
For the ellipse $\tfrac{x^2}{a^2}+\tfrac{y^2}{b^2}=1$ and a point $(u,v)$ other than the center, the tangents from $(u,v)$, when there are two, touch at the points of the line
$$\frac{ux}{a^2}+\frac{vy}{b^2}=1.$$
:::

__Proof.__ The point $(u,v)$ comes from $(\tfrac ua,\tfrac vb)$, whose polar for the unit circle is $\tfrac uaX+\tfrac vbY=1$. Substituting $X=\tfrac xa$ and $Y=\tfrac yb$ gives the displayed line. $\square$

The three cases and reciprocity carry over in the same way.

For example, from $(4,1)$ the tangents to $\tfrac{x^2}4+y^2=1$ touch where the ellipse meets $\tfrac{4x}4+\tfrac{y}{1}=1$, that is, $x+y=1$. Substituting $y=1-x$ gives $\tfrac54x^2-2x=0$, so the contacts are $(0,1)$ and $(\tfrac85,-\tfrac35)$ ({{ref:fig:ellpolar}}).

{{fig:ellpolar}}

A stretch keeps tangency but not right angles. The normal to the ellipse at a point is not the image of the normal to the circle, and a focus of the ellipse is not the image of anything special on the circle. Any fact about normals or foci has to be proved on the ellipse itself.

### Practice

{{item:p-ellpolar}}

{{item:p-recip}}

{{item:p-envelope}}`
    },
    "G3.6.4": {
      body: String.raw`Let $O$ be a point and let $\ell$ and $m$ be two lines, neither through $O$. The __projection__ from $O$ sends a point $X$ of $\ell$ to the point where line $OX$ meets $m$. Projection changes lengths and ratios of lengths. One combination of four points survives.

:::theorem projection | Projection between two lines | ; central projection
Give $\ell$ and $m$ parameters, $X(t)=A+t\,\mathbf d$ and $Y(s)=B+s\,\mathbf e$. The projection from $O$ sends the point with parameter $t$ to the point with parameter
$$s=\frac{\alpha t+\beta}{\gamma t+\delta},\qquad \alpha\delta-\beta\gamma\ne0.$$
The point of $\ell$ with $\gamma t+\delta=0$ has no image, and the point of $m$ with $s=\tfrac\alpha\gamma$ is not an image.
:::

__Proof.__ The points $O$, $X(t)$ and $Y(s)$ are collinear exactly when $\det\bigl(X(t)-O,\,Y(s)-O\bigr)=0$. Expanding the determinant gives an equation of the form $\gamma ts+\delta s-\alpha t-\beta=0$, linear in $s$ and in $t$, which is the displayed formula. If $\alpha\delta-\beta\gamma$ were $0$, the fraction would not depend on $t$, and every point of $\ell$ would go to the same point. But two different points of $\ell$ lie on two different lines through $O$, since $O$ is not on $\ell$, and those lines meet $m$ at different points. The point with $\gamma t+\delta=0$ is the one where $OX$ is parallel to $m$. The point $s=\tfrac\alpha\gamma$ of $m$ is where the line through $O$ parallel to $\ell$ meets $m$. $\square$

For four distinct points $a,b,p,q$ on a line, given by their coordinates, the __cross ratio__ is
$$(a,b;p,q)=\frac{p-a}{p-b}\bigg/\frac{q-a}{q-b}.$$

:::theorem crossratio | The cross ratio survives projection | cross ratio
If $f(t)=\dfrac{\alpha t+\beta}{\gamma t+\delta}$ with $\alpha\delta-\beta\gamma\ne0$, and $a,b,p,q$ are four distinct points with images, then
$$\bigl(f(a),f(b);f(p),f(q)\bigr)=(a,b;p,q).$$
:::

__Proof.__ Subtracting two values,
$$f(z)-f(w)=\frac{(\alpha\delta-\beta\gamma)(z-w)}{(\gamma z+\delta)(\gamma w+\delta)}.$$
So $\dfrac{f(p)-f(a)}{f(p)-f(b)}=\dfrac{p-a}{p-b}\cdot\dfrac{\gamma b+\delta}{\gamma a+\delta}$, and the same with $q$ in place of $p$. In the quotient the factor $\tfrac{\gamma b+\delta}{\gamma a+\delta}$ cancels. $\square$

Ratios of lengths along one line are not a special case: the coordinate on $m$ need not be measured in the same units as the coordinate on $\ell$, and the theorem does not care, because a change of unit or origin is itself of the form $\tfrac{\alpha t+\beta}{\gamma t+\delta}$.

{{item:e-proj}}

{{item:c-pole}}

### A point and its pole

The polar gives a cross ratio of $-1$. When $(a,b;p,q)=-1$ we say that $p$ and $q$ split $a$ and $b$ __harmonically__.

:::theorem harmonic | A point and its polar split a secant harmonically | harmonic division
Let $Q$ be a point other than the center of a circle, and let a line through $Q$ meet the circle at $X$ and $Y$. Measure positions along the line from the midpoint $M$ of $XY$, so that $X=-h$, $Y=h$ and $Q=q$. If $Q\ne M$, the line meets the polar of $Q$ at the point $P=p$ with
$$pq=h^2,\qquad (X,Y;P,Q)=-1.$$
If $Q=M$, the line is parallel to the polar of $Q$.
:::

__Proof.__ Let $O$ be the center, $r$ the radius and $\mathbf e$ a unit vector along the line, so that $OM\perp\mathbf e$. A point $Z$ lies on the polar of $Q$ exactly when $\overrightarrow{OZ}\cdot\overrightarrow{OQ}=r^2$, which is $ux+vy=r^2$ in coordinates. With $\overrightarrow{OP}=\overrightarrow{OM}+p\,\mathbf e$ and $\overrightarrow{OQ}=\overrightarrow{OM}+q\,\mathbf e$, this reads $OM^2+pq=r^2$, so $pq=r^2-OM^2=h^2$. When $q=0$ no $p$ works, which is the parallel case. Otherwise
$$(-h,h;p,q)=\frac{p+h}{p-h}\cdot\frac{q-h}{q+h},$$
and with $q=\tfrac{h^2}p$ the second factor is $\tfrac{h-p}{h+p}$, so the product is $-1$. $\square$

{{item:e-harm}}

### Projecting a circle onto a chord

Projection from a point of a circle sends the circle onto a line. Two such projections onto the same chord are tied together by a constant.

:::theorem quotient | Projecting a circle onto a chord from two of its points | ; projection from a circle
Let $A$, $B$, $C$, $D$ be points of a circle, with $C$ and $D$ on the same arc $AB$. For a point $P$ of the other arc, let $PC$ and $PD$ meet $AB$ at $P_1$ and $P_2$. Then
$$\frac{AP_1}{P_1B}\bigg/\frac{AP_2}{P_2B}=\frac{CA\cdot DB}{CB\cdot DA},$$
the same for every $P$ on that arc.
:::

__Proof.__ The triangles $APP_1$ and $P_1PB$ have the same height from $P$, so by the ratio lemma (G3.5.3),
$$\frac{AP_1}{P_1B}=\frac{PA\sin\angle APC}{PB\sin\angle CPB}.$$
The angles $\angle APC$ and $\angle CPB$ are inscribed angles on the chords $CA$ and $CB$, so with $R$ the radius, $\sin\angle APC=\tfrac{CA}{2R}$ and $\sin\angle CPB=\tfrac{CB}{2R}$ (G3.5.1). Hence $\tfrac{AP_1}{P_1B}=\tfrac{PA\cdot CA}{PB\cdot CB}$. In the same way $\tfrac{AP_2}{P_2B}=\tfrac{PA\cdot DA}{PB\cdot DB}$, and in the quotient the unknown lengths $PA$ and $PB$ cancel. $\square$

Dividing this identity for two points $P$ and $Q$ of the arc shows that the cross ratios $(A,B;P_1,Q_1)$ and $(A,B;P_2,Q_2)$ are equal.

{{item:e-cyclic}}

### Practice

{{item:p-recover}}

{{item:p-pumac17}}

{{item:p-pumac15}}

{{item:p-bmt17}}`
    },
    "G3.6.5": {
      body: String.raw`A family of lines is given by a parameter, and we ask how many members pass through a given point. The method is always the same. Hold the point fixed, and solve for the parameter.

Return to the family of the opening, $y=2t^2x-t^4$ with $-1\le t\le1$. Write $a=t^2$. Then the member is $y=2ax-a^2$, the tangent to $y=x^2$ at $(a,a^2)$, and $a$ runs over $[0,1]$. A member is determined by its slope $2a$, so distinct values of $a$ give distinct lines, while each $a>0$ comes from two parameters $t=\pm\sqrt a$ and $a=0$ from one.

:::theorem count | Members of the tangent family through a point | ; restricted tangent family
The members $y=2ax-a^2$, $0\le a\le1$, through the point $(X,Y)$ correspond to the roots in $[0,1]$ of
$$a^2-2Xa+Y=0.$$
The number of distinct members through $(X,Y)$ is
1. two when $0\le Y<X^2$ and $Y\ge2X-1$ and $0<X<1$;
2. one when $Y=X^2$ with $0\le X\le1$, or when exactly one root lies in $[0,1]$;
3. zero otherwise.
:::

__Proof.__ The equation comes from substituting $(X,Y)$ into $y=2ax-a^2$. Its roots are $X\pm\sqrt{X^2-Y}$, real exactly when $Y\le X^2$, and equal when $Y=X^2$. Both roots lie in $[0,1]$ exactly when the smaller is at least $0$ and the larger at most $1$. The smaller root $X-\sqrt{X^2-Y}$ is at least $0$ when $X\ge0$ and $Y\ge0$, and the larger is at most $1$ when $X\le1$ and $1-2X+Y\ge0$. These are the conditions in the first case. $\square$

The boundary of the two-member region has three parts. The arc $Y=X^2$ is where the two roots merge. The lines $Y=0$ and $Y=2X-1$ are the end members $a=0$ and $a=1$: a point on one of them has an end of $[0,1]$ as a root. Notice that the boundary came out of the equation. We did not assume that the envelope of the family is the parabola, and the straight parts of the boundary are not part of any envelope. They come from the restriction on the parameter.

To prove that a point is counted correctly we need both directions: each admissible root gives a member through the point, which is substitution, and each member through the point gives an admissible root, which is the derivation. A witness for each case is a point with a known count, such as the ones in the next example.

{{item:e-family}}

{{item:c-family1}}

{{item:c-family2}}

### Practice

{{item:p-count}}

{{item:p-area}}

{{item:p-pumac08}}`
    },
    "G3.6.6": {
      body: String.raw`To intersect two curves, the direct method substitutes one equation into the other and expands. That often produces a quartic. Before expanding, look for a way to factor the system.

### Pull back, and use the symmetry

The image of a curve under a motion $T$ is the set of points $P$ with $T^{-1}(P)$ on the curve, as in Section G3.6.1. Its common points with the original curve are the points $P$ with both $P$ and $T^{-1}(P)$ on the curve. If the motion is a rotation and the curve has an axis of symmetry, the rotation is the product of two reflections, one of them in that axis, so the image is also the reflection of the curve in a second line. Then the common points either lie on that line or come in pairs swapped by the reflection. Both kinds must be kept.

{{item:e-aime25}}

### Combinations that split into lines

If $f=0$ and $g=0$ are two curves, every common point also satisfies $f+\lambda g=0$ for every $\lambda$. The curves $f+\lambda g=0$ form the __pencil__ of the two curves. For two conics we look for a $\lambda$ that makes $f+\lambda g$ a product of two linear factors.

:::theorem pencil | Splitting a pencil of conics | ; pencil of conics
Write the conic $ax^2+bxy+cy^2+dx+ey+f=0$ with the symmetric matrix
$$M=\begin{pmatrix}a&b/2&d/2\\b/2&c&e/2\\d/2&e/2&f\end{pmatrix}.$$
If the conic is a pair of lines, then $\det M=0$. So for two conics $F$ and $G$, the values of $\lambda$ for which $F+\lambda G$ can split are among the roots of $\det(M_F+\lambda M_G)=0$, a cubic in $\lambda$.
:::

__Proof.__ If the conic is $(px+qy+r)(p'x+q'y+r')$, then $M=\tfrac12(\mathbf w\mathbf w'^{T}+\mathbf w'\mathbf w^{T})$ with $\mathbf w=(p,q,r)$ and $\mathbf w'=(p',q',r')$. Any vector perpendicular to both $\mathbf w$ and $\mathbf w'$ is sent to $\mathbf 0$ by $M$, so $M$ is singular. $\square$

The converse needs care, which is why each candidate is factored by hand. A root $\lambda$ may give two real lines, a single point, or a pair of lines that are not real. And even two real lines are useful only if we then intersect each line with one of the original curves and check the points in both equations.

For two circles the pencil is simpler: subtracting the equations cancels $x^2+y^2$ and leaves a line, the radical axis (G3.3.1). For two conics with no common real point the method can give nothing useful. For instance $x^2+y^2=1$ and $xy=2$ have no common point, and the splitting combinations $(x+y)^2=5$ and $(x-y)^2=-3$ either give lines that miss both curves or give no real lines at all.

{{item:e-hmmt05}}

{{item:c-circles}}

### Practice

{{item:p-swap}}

{{item:p-ahsme56}}

{{item:p-fourcircle}}`
    },
    "G3.6.7": {
      body: String.raw`A __locus__ is the set of points produced by a moving construction. Finding an equation that the points satisfy is half the work. The other half is to decide which points of that curve the construction really produces.

Three questions catch most of the exclusions.
1. Does every point of the curve come from an allowed position of the construction? A chord must have two ends, a segment must stay within its ends, and a radius must be positive.
2. Did clearing a denominator, squaring or dividing add or remove a point? A point where a denominator vanishes, or where the motion would need a point at infinity, is a typical omission.
3. Is the question about the locus or about its closure? The closure adds the limiting points that are never reached.

Polar coordinates help when the construction is a rotation about a fixed point, because then one coordinate is constant along the motion. They do not help otherwise.

{{item:e-midpt}}

{{item:e-chmmc19}}

{{item:c-closure}}

### Practice

{{item:p-bmt25}}

{{item:p-aime92}}

{{item:p-inverse}}`
    },
    "G3.6.8": {
      body: String.raw`A question that asks for the configuration with a unique point, or for how many configurations exist, needs a proof of the count. Finding one configuration is not enough. We must also show that no other configuration exists.

Two routes are usually available, and it is worth having both.
- The analytic route reduces the count to the number of admissible roots of an equation. For two circles, or two conics, the count is the number of real common points.
- The geometric route turns the condition into a picture: two circles that touch, a point on a polar, a sum of distances that reaches its least value.

A unique point often means a tangency, but not always. For a restricted family, a positive discriminant can still give a unique admissible member, because one root lies outside the range of the parameter.

{{item:e-bmt19}}

{{item:e-unique}}

### Practice

{{item:p-quarter}}

{{item:p-twoway}}

{{item:p-onecircle}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

- A rotation removes the $xy$ term and keeps $B^2-4AC$ ({{ref:rotate}}). The image of a curve is found by pulling points back. A stretch keeps tangency, incidence and ratios of areas, and nothing metric.
- The equation of contact $s^2-2us+v=0$ counts the tangents from a point to $y=x^2$, and their contacts lie on $y=2ux-v$ ({{ref:parabtangent}}, {{ref:contact}}).
- The polar $ux+vy=r^2$, or $\tfrac{ux}{a^2}+\tfrac{vy}{b^2}=1$ for an ellipse, gives the chord of contact without the contacts, and the relation is reciprocal ({{ref:polar}}, {{ref:ellpolar}}).
- Projection between lines is a map $\tfrac{\alpha t+\beta}{\gamma t+\delta}$ and keeps the cross ratio ({{ref:projection}}, {{ref:crossratio}}). A point and its polar split every secant harmonically ({{ref:harmonic}}). Projections of a circle onto a chord from two of its points differ by a constant quotient ({{ref:quotient}}).
- Members of a restricted family through a point are the admissible roots of an equation in the parameter, and the boundaries come from double roots and from the ends of the range ({{ref:count}}).
- A symmetry or a splitting combination factors a system before any expansion ({{ref:pencil}}).
- A locus is an equation together with a list of exclusions, and a count of configurations is a proof in both directions.

### Signals to look for

- An $xy$ term, or a curve turned by a known angle: rotate, or pull back.
- An ellipse in a question about areas or tangency: stretch it to a circle.
- Two tangents from one point: the chord of contact, or the polar.
- Points on a line seen from a point, or a circle seen from one of its points: the cross ratio.
- A family of lines and a point: solve for the parameter, then restrict it.
- Two curves with a common symmetry, or two conics: subtract, or find the combination that splits.
- A moving construction: the equation first, then the exclusions.
- The word unique: a tangency, or a single admissible root.

### Where this goes next

Chapter G3.7 replaces Cartesian coordinates by affine and barycentric coordinates, which carry the triangle with them and remove the unknowns that elimination left behind. The polar returns in Chapter G3.12, and the counting of configurations returns in Chapter G3.10, where the extreme case of an inequality is often the unique configuration.

### Reference cards

- [[conic-classification]] Classifying a conic by $B^2-4AC$.
- [[axis-stretch-area]] Stretching an axis multiplies areas by a constant.
- [[conic-tangent-lines]] Tangent lines to conics.
- [[pole-polar]] Poles and polars.
- [[cross-ratio]] The cross ratio.
- [[harmonic-bundle]] Harmonic division.`
  },
  items: {
    "c-open": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`How many different lines of the family pass through $H=(\tfrac12,0)$?`,
      choices: [String.raw`Three, one for each root $t=0,1,-1$.`, String.raw`Two.`, String.raw`One.`, String.raw`None, because $H$ is not on the parabola.`],
      solution: String.raw`Two. The roots $t=1$ and $t=-1$ give the same line $y=2x-1$, because the line depends only on $t^2$. The root $t=0$ gives the $x$-axis. So three parameter values produce two lines, as in {{ref:fig:open}}.`
    },
    "e-rotate": {
      kind: "example",
      title: String.raw`Removing the mixed term`,
      problem: String.raw`Identify the curve $5x^2-6xy+5y^2=8$ and find its axes.`,
      solution: String.raw`Here $A=C=5$, so by {{ref:rotate}} a turn of $45^\circ$ removes the $xy$ term. Substitute
$$x=\frac{u-v}{\sqrt2},\qquad y=\frac{u+v}{\sqrt2}.$$
Then $x^2+y^2=u^2+v^2$ and $xy=\tfrac12(u^2-v^2)$, so
$$5(u^2+v^2)-3(u^2-v^2)=2u^2+8v^2=8,$$
that is, $\tfrac{u^2}4+v^2=1$. The curve is an ellipse with semi-axes $2$ along the line $y=x$ and $1$ along $y=-x$ ({{ref:fig:rotate}}).

{{fig:rotate}}`
    },
    "c-rotate": {
      kind: "checkpoint",
      answer: "A",
      q: String.raw`Without rotating, what kind of curve is $x^2+4xy+y^2=3$?`,
      choices: [String.raw`A hyperbola`, String.raw`An ellipse`, String.raw`A parabola`, String.raw`A circle, because $A=C$`],
      solution: String.raw`A hyperbola, because $B^2-4AC=16-4=12>0$ ({{ref:rotate}}) ({{ref:fig:c-rotate}}). The equal coefficients $A=C$ say only that the axes of the curve are at $45^\circ$ to the coordinate axes. In the turned frame the equation is $3x'^2-y'^2=3$.

{{fig:c-rotate}}`
    },
    "e-aime88": {
      kind: "example",
      slug: "1988-aime-14",
      title: String.raw`Reflecting a hyperbola`,
      solution: String.raw`Reflection in the line $y=2x$, whose direction makes an angle $\varphi$ with $\tan\varphi=2$, is
$$R=\begin{pmatrix}\cos2\varphi&\sin2\varphi\\ \sin2\varphi&-\cos2\varphi\end{pmatrix}=\frac15\begin{pmatrix}-3&4\\4&3\end{pmatrix},$$
using $\cos2\varphi=\tfrac{1-4}{1+4}$ and $\sin2\varphi=\tfrac{2\cdot2}{1+4}$. It fixes $(1,2)$ and reverses $(2,-1)$, as it should.

A point $P=(x,y)$ is on $C^*$ exactly when its reflection $R(P)=\bigl(\tfrac{-3x+4y}5,\tfrac{4x+3y}5\bigr)$ is on $xy=1$. So
$$(-3x+4y)(4x+3y)=25,$$
which expands to $-12x^2+7xy+12y^2=25$, or
$$12x^2-7xy-12y^2+25=0$$
({{ref:fig:aime88}}). Then $b=-7$, $c=-12$ and $bc=\boxed{84}$.

{{fig:aime88}}`
    },
    "e-maxtri": {
      kind: "example",
      title: String.raw`The largest triangle in an ellipse`,
      problem: String.raw`Find the largest area of a triangle with its vertices on the ellipse $\tfrac{x^2}9+\tfrac{y^2}4=1$.`,
      solution: String.raw`The map $(x,y)\mapsto(\tfrac x3,\tfrac y2)$ sends the ellipse to the unit circle, sends triangles with vertices on the ellipse to triangles with vertices on the circle and back, and divides every area by $6$. So the answer is $6$ times the largest area of a triangle in the unit circle.

That triangle is equilateral. If two vertices are fixed, the third should be as far as possible from the line through them, which is the midpoint of the arc between them, so the largest triangle is isosceles from each of its vertices. The equilateral triangle in the unit circle has side $\sqrt3$ and area $\tfrac{3\sqrt3}4$. The answer is
$$6\cdot\frac{3\sqrt3}4=\frac{9\sqrt3}2.$$
In {{ref:fig:maxtri}} the vertex $C$ is at the top of the ellipse, and $A$ and $B$ are at height $-1$, the images of an equilateral triangle. Every rotation of that equilateral triangle gives another largest triangle, and most of them have no vertex at the top.

{{fig:maxtri}}`
    },
    "c-stretch": {
      kind: "checkpoint",
      answer: "D",
      q: String.raw`Which question about the ellipse $\tfrac{x^2}9+\tfrac{y^2}4=1$ can be answered by stretching it to the unit circle and answering the same question there?`,
      choices: [String.raw`The largest perimeter of an inscribed quadrilateral`, String.raw`The longest chord at $45^\circ$ to the $x$-axis`, String.raw`The largest angle at which a chord is seen from the center`, String.raw`The largest area of an inscribed quadrilateral`],
      solution: String.raw`The area question ({{ref:fig:c-stretch}}). The stretch $(x,y)\mapsto(\tfrac x3,\tfrac y2)$ multiplies every area by $\tfrac16$, so the quadrilateral of largest area goes to the one of largest area. In the unit circle that is a square, area $2$, so the answer for the ellipse is $12$. Lengths are divided by different numbers in different directions, so perimeters, chords and angles do not carry over.

{{fig:c-stretch}}`
    },
    "p-orient": {
      kind: "practice",
      answer: "-11/2",
      problem: String.raw`The triangle with vertices $A=(0,0)$, $B=(4,1)$ and $C=(1,3)$ is reflected in the line $y=2x$. The reflection fixes $A$ and sends $B$ to $E$ and $C$ to $F$. Find the signed area $\tfrac12\det(E,F)$ of triangle $AEF$.`,
      solution: String.raw`With the reflection matrix found for the hyperbola earlier in this section, $E=\bigl(-\tfrac85,\tfrac{19}5\bigr)$ and $F=\bigl(\tfrac95,\tfrac{13}5\bigr)$. Then
$$\begin{aligned}\tfrac12\det(E,F)&=\tfrac12\cdot\frac{-8\cdot13-19\cdot9}{25}\\&=\tfrac12\cdot\frac{-275}{25}=-\frac{11}2.\end{aligned}$$
The original triangle has signed area $\tfrac12\det(B,C)=\tfrac12(12-1)=\tfrac{11}2$. A reflection has determinant $-1$, so it keeps the area and reverses the orientation ({{ref:fig:orient}}).

{{fig:orient}}`
    },
    "p-smt24": {
      kind: "practice",
      slug: "2024-smt-geometry-7",
      answer: "pi/2-3sqrt(3)/4",
      solution: String.raw`By symmetry $A=(-x_0,k)$ and $B=(x_0,k)$, and $\angle AOB=120^\circ$ means each of $OA$, $OB$ makes $60^\circ$ with the $y$-axis, so $x_0=\sqrt3\,k$. On the ellipse, $\tfrac{3k^2}9+k^2=1$, so $k=\tfrac{\sqrt3}2$ and $x_0=\tfrac32$.

Now divide $x$ by $3$. The ellipse becomes the unit circle, the line stays at height $\tfrac{\sqrt3}2$, and areas are divided by $3$ ({{ref:fig:smt24}}). Above that height the unit circle has a segment whose chord subtends $60^\circ$ at the center, of area
$$\tfrac12\Bigl(\frac\pi3-\sin\frac\pi3\Bigr)=\frac\pi6-\frac{\sqrt3}4.$$
Multiplying by $3$, the area above the line is $\dfrac\pi2-\dfrac{3\sqrt3}4$.

{{fig:smt24}}`
    },
    "p-pumac20": {
      kind: "practice",
      slug: "2020-pumac-division-a-geometry-6",
      answer: "118",
      solution: String.raw`Take any ellipse through $A$, $B$, $C$, and apply a stretch along its axes that turns it into a circle of radius $r$. The triangle becomes a triangle inscribed in that circle, and the ratio of the two areas is unchanged. As in the example on the largest triangle in an ellipse, an inscribed triangle has area at most $\tfrac{3\sqrt3}4r^2$, so
$$\begin{aligned}\frac{\text{area of ellipse}}{\text{area of }ABC}&=\frac{\pi r^2}{\text{area of the image}}\\&\ge\frac{\pi}{3\sqrt3/4}=\frac{4\pi}{3\sqrt3},\end{aligned}$$
with equality when the image is equilateral. A stretch can make $ABC$ equilateral, and its circumcircle pulls back to an ellipse through $A$, $B$, $C$ centered at the centroid ({{ref:fig:pumac20}}). So the least area is
$$84\cdot\frac{4\pi}{3\sqrt3}=\frac{112\sqrt3\,\pi}3,$$
using Heron's formula for the area $84$. The answer is $112+3+3=118$.

{{fig:pumac20}}`
    },
    "e-chord": {
      kind: "example",
      title: String.raw`Tangents from a point below the parabola`,
      problem: String.raw`From $P=(1,-2)$ two tangents are drawn to $y=x^2$, touching at $S$ and $T$. Find the area of triangle $PST$ and the area between the chord $ST$ and the parabola.`,
      solution: String.raw`The equation of contact is $s^2-2s-2=0$, so the contacts are at $x=1\pm\sqrt3$, and by {{ref:contact}} the chord $ST$ is $y=2x+2$ ({{ref:fig:chord}}). With $S=(1-\sqrt3,\,4-2\sqrt3)$ and $T=(1+\sqrt3,\,4+2\sqrt3)$,
$$\begin{aligned}\det(S-P,\,T-P)&=-\sqrt3\,(6+2\sqrt3)\\&\quad-\sqrt3\,(6-2\sqrt3)\\&=-12\sqrt3,\end{aligned}$$
so the triangle has area $6\sqrt3$.

The region between the chord and the parabola is a parabolic segment whose ends differ by $d=2\sqrt3$ in $x$. Its area is $\tfrac{d^3}6=4\sqrt3$, two thirds of the triangle, as Archimedes found. In general the triangle from the tangents at $x=s$ and $x=t$ has area $\tfrac14|s-t|^3$ and the segment has area $\tfrac16|s-t|^3$.

{{fig:chord}}`
    },
    "c-chord": {
      kind: "checkpoint",
      answer: "D",
      q: String.raw`By {{ref:contact}}, the line $y=4x-5$ is $y=2ux-v$ for the point $(u,v)=(2,5)$. Which statement is true?`,
      choices: [String.raw`The tangents from $(2,5)$ touch $y=x^2$ where it meets $y=4x-5$.`, String.raw`The point $(2,5)$ lies on the parabola.`, String.raw`Two tangents pass through $(2,5)$.`, String.raw`No tangent passes through $(2,5)$, and $y=4x-5$ misses the parabola.`],
      solution: String.raw`Since $5>2^2$, the point is inside the parabola, the third case of {{ref:contact}} ({{ref:fig:c-chord}}). Indeed $x^2-4x+5$ has discriminant $16-20<0$, so the line misses the curve.

{{fig:c-chord}}`
    },
    "c-vertical": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`How many lines through $(3,9)$ meet the parabola $y=x^2$ at only one point?`,
      choices: [String.raw`One`, String.raw`Two`, String.raw`Three`, String.raw`Infinitely many`],
      solution: String.raw`Two ({{ref:fig:c-vertical}}). A line $y-9=m(x-3)$ gives $x^2-mx+3m-9=0$, with roots $3$ and $m-3$, and they are equal only for $m=6$, the tangent. The second line is the vertical one, $x=3$. Substituting it gives no quadratic at all, so the double-root test does not apply: it meets the parabola once and crosses it there.

{{fig:c-vertical}}`
    },
    "e-smt22": {
      kind: "example",
      slug: "2022-smt-general-16",
      title: String.raw`A circle resting in a parabola`,
      solution: String.raw`Substitute $x^2=y$ into $x^2+(y-a)^2=r^2$:
$$y^2+(1-2a)y+a^2-r^2=0.$$
The circle touches the parabola at $(\pm b,c)$, symmetric in the axis, so $c$ is a double root. Then $c=\tfrac{2a-1}2$, so $a=c+\tfrac12$, and the discriminant $(1-2a)^2-4(a^2-r^2)$ vanishes, so $r^2=a-\tfrac14$.

The condition $a+c=4b^2-1=4c-1$ becomes $2c+\tfrac12=4c-1$, so $c=\tfrac34$, $a=\tfrac54$ and $r=1$ ({{ref:fig:smt22}}).

The finite region lies between the parabola and the lower arc of the circle. Draw the chord $y=\tfrac34$ between the contacts $x=\pm\tfrac{\sqrt3}2$. Between this chord and the parabola is a parabolic segment of width $\sqrt3$, of area $\tfrac16(\sqrt3)^3=\tfrac{\sqrt3}2$, by the segment formula found earlier in this section. The region is that segment with one piece removed: the circular segment between the chord and the lower arc. Its chord is at distance $\tfrac12$ from the center, so it subtends $120^\circ$ and the piece has area $\tfrac12\bigl(\tfrac{2\pi}3-\tfrac{\sqrt3}2\bigr)$. So the area is
$$\frac{\sqrt3}2-\Bigl(\frac\pi3-\frac{\sqrt3}4\Bigr)=\boxed{\frac{3\sqrt3}4-\frac\pi3}.$$

{{fig:smt22}}`
    },
    "p-umd04": {
      kind: "practice",
      slug: "2004-umd-hsmc-part-i-22",
      prompt: "Enter the letter of your choice.",
      answer: "C",
      solution: String.raw`Substituting $y^2=x^2$ gives $2x^2-2Ax+A^2-1=0$. A root $x\ne0$ gives the two points $(x,x)$ and $(x,-x)$, and the root $x=0$ gives only $(0,0)$. So there are exactly $3$ solutions when one root is $0$ and the other is not. The root $0$ needs $A^2=1$, and then the other root is $A\ne0$. So $A=\pm1$, two values ({{ref:fig:umd04}}), choice C.

{{fig:umd04}}`
    },
    "p-normal": {
      kind: "practice",
      answer: "sqrt(11)/2",
      problem: String.raw`A circle centered at $(0,3)$ touches the parabola $y=x^2$ at exactly two points. Find its radius.`,
      solution: String.raw`Substituting $x^2=y$ into $x^2+(y-3)^2=r^2$ gives $y^2-5y+9-r^2=0$. A double root needs $25=4(9-r^2)$, so $r^2=\tfrac{11}4$, and the root is $y=\tfrac52>0$, which gives the two contacts $\bigl(\pm\sqrt{5/2},\tfrac52\bigr)$ ({{ref:fig:normal}}). The radius is $\dfrac{\sqrt{11}}2$.

The circle of radius $3$ through the vertex is not an answer: then $y^2-5y=0$ has the roots $0$ and $5$, so that circle touches at the vertex and crosses the parabola at two more points.

{{fig:normal}}`
    },
    "p-perp": {
      kind: "practice",
      answer: "-1/4",
      problem: String.raw`Two tangent lines of $y=x^2$ are perpendicular. Their intersection always lies on one horizontal line $y=k$. Find $k$.`,
      solution: String.raw`The tangents at $x=s$ and $x=t$ have slopes $2s$ and $2t$, and by {{ref:contact}} they meet at $\bigl(\tfrac{s+t}2,st\bigr)$. They are perpendicular when $4st=-1$, so they meet at height $st=-\tfrac14$ ({{ref:fig:perp}}). This line is the directrix of the parabola (G2.9.1).

{{fig:perp}}`
    },
    "e-pole": {
      kind: "example",
      title: String.raw`Where two tangents meet`,
      problem: String.raw`The line $x+2y=5$ cuts the circle $x^2+y^2=10$ at $S$ and $T$. Find the point where the tangents at $S$ and $T$ meet.`,
      solution: String.raw`By {{ref:polar}}, the tangents meet at the point $P=(u,v)$ whose polar $ux+vy=10$ is the line $ST$. Writing $x+2y=5$ as $2x+4y=10$ gives $P=(2,4)$, without finding $S$ and $T$.

As a check, $S=(3,1)$ and $T=(-1,3)$, and the tangents $3x+y=10$ and $-x+3y=10$ meet at $(2,4)$ ({{ref:fig:pole}}).

{{fig:pole}}`
    },
    "e-lehigh06": {
      kind: "example",
      slug: "2006-lehigh-math-contest-28",
      title: String.raw`Contacts on the polar`,
      solution: String.raw`By {{ref:polar}}, the contacts lie on the polar of $Q=(4,2)$ for $x^2+y^2=2$, which is $4x+2y=2$, or $y=1-2x$. Substituting,
$$x^2+(1-2x)^2=2,\qquad 5x^2-4x-1=0,$$
so $x=1$ or $x=-\tfrac15$. The contacts are $P_1=(1,-1)$ and $P_2=\bigl(-\tfrac15,\tfrac75\bigr)$ ({{ref:fig:lehigh06}}).

{{fig:lehigh06}}`
    },
    "c-center": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`A point $P$ moves away from the center $O$ of a circle along a fixed ray. What does its polar do?`,
      choices: [String.raw`It turns about a fixed point.`, String.raw`It moves away from $O$, staying perpendicular to the ray.`, String.raw`It moves toward $O$, staying perpendicular to the ray.`, String.raw`It stays where it is.`],
      solution: String.raw`The polar is perpendicular to $OP$ at distance $\tfrac{r^2}{OP}$ from $O$ ({{ref:fig:c-center}}). The direction of $OP$ is fixed and $OP$ grows, so the polar moves toward $O$ without turning. In the other direction, as $P$ approaches $O$ the polar moves off without bound, and $O$ itself has no polar.

{{fig:c-center}}`
    },
    "c-inside": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`The line $x+y=4$ does not meet the circle $x^2+y^2=4$. Where is its pole?`,
      choices: [String.raw`At $(4,4)$`, String.raw`At $(1,1)$`, String.raw`At $(2,2)$`, String.raw`It has none, since the line misses the circle.`],
      solution: String.raw`The polar of $(u,v)$ is $ux+vy=4$, and this is $x+y=4$ for $(u,v)=(1,1)$, a point inside the circle ({{ref:fig:inside}}). A line that misses the circle has its pole inside; a line that cuts it has its pole outside. The point $(2,2)$ is the foot of the perpendicular from $O$ to the line, not the pole.

{{fig:inside}}`
    },
    "c-tangent": {
      kind: "checkpoint",
      answer: "A",
      q: String.raw`The polar of $P$ with respect to a circle passes through $P$ itself. Where is $P$?`,
      choices: [String.raw`On the circle`, String.raw`At the center`, String.raw`Inside the circle but not at the center`, String.raw`Outside the circle`],
      solution: String.raw`On the circle ({{ref:fig:c-tangent}}). If $P=(u,v)$ lies on $ux+vy=r^2$, then $u^2+v^2=r^2$. Its polar is then the tangent at $P$.

{{fig:c-tangent}}`
    },
    "p-ellpolar": {
      kind: "practice",
      answer: "8sqrt(10)/5",
      problem: String.raw`From $P=(3,4)$ two tangents are drawn to the ellipse $\tfrac{x^2}9+\tfrac{y^2}4=1$. Find the distance between their points of contact.`,
      solution: String.raw`By {{ref:ellpolar}}, the contacts lie on $\tfrac{3x}9+\tfrac{4y}4=1$, that is, $\tfrac x3+y=1$. Substituting $y=1-\tfrac x3$ gives $\tfrac{x^2}9+\tfrac{(3-x)^2}{36}=1$, which is $5x^2-6x-27=0$, so $x=3$ or $x=-\tfrac95$. The contacts are $(3,0)$ and $\bigl(-\tfrac95,\tfrac85\bigr)$ ({{ref:fig:p-ellpolar}}), and their distance is
$$\sqrt{\Bigl(\frac{24}5\Bigr)^2+\Bigl(\frac85\Bigr)^2}=\frac{8\sqrt{10}}5.$$

{{fig:p-ellpolar}}`
    },
    "p-envelope": {
      kind: "practice",
      answer: "pi",
      problem: String.raw`From each point $P$ of the circle $x^2+y^2=36$, the two tangents to the ellipse $\frac{x^2}9+\frac{y^2}4=1$ are drawn. The lines joining their points of contact are all tangent to one fixed ellipse. Find its area.`,
      solution: String.raw`For $P=(u,v)$ with $u^2+v^2=36$, {{ref:ellpolar}} says that the contacts lie on the line
$$\frac{ux}9+\frac{vy}4=1.$$

__When is it tangent to an ellipse?__ The tangent to $\frac{x^2}{a^2}+\frac{y^2}{b^2}=1$ at a point $(p,q)$ of that ellipse is $\frac{px}{a^2}+\frac{qy}{b^2}=1$, by the same theorem. The two equations are the same line when $p=\frac{a^2u}9$ and $q=\frac{b^2v}4$, and $(p,q)$ is on the ellipse when
$$\frac{a^2u^2}{81}+\frac{b^2v^2}{16}=1.$$

__One ellipse for every $P$.__ This has to follow from $\frac{u^2}{36}+\frac{v^2}{36}=1$. So take $\frac{a^2}{81}=\frac{b^2}{16}=\frac1{36}$, that is, $a=\frac96=\frac32$ and $b=\frac46=\frac23$. With these values every one of the lines is tangent to
$$\frac{x^2}{9/4}+\frac{y^2}{4/9}=1,$$
which is drawn in {{ref:fig:p-envelope}}. Its area is $\pi ab=\pi\cdot\frac32\cdot\frac23=\pi$.

{{fig:p-envelope}}

No other ellipse is touched by all these lines: a tangent line moves around the curve and determines it point by point.`
    },
    "p-recip": {
      kind: "practice",
      answer: "1",
      problem: String.raw`For each point $P$ of the line $x=5$, draw the chord joining the contacts of the two tangents from $P$ to the circle $x^2+y^2=5$. All these chords pass through one point $F$. Find the distance from the center to $F$.`,
      solution: String.raw`By {{ref:polar}}, the chord for $P=(5,v)$ is $5x+vy=5$, and every one of these lines passes through $F=(1,0)$. By reciprocity this had to happen: $F$ is the pole of the line $x=5$, since the polar of $(1,0)$ is $x=5$, and every point of $x=5$ has a polar through $F$ ({{ref:fig:recip}}). The distance is $1$.

{{fig:recip}}`
    },
    "e-proj": {
      kind: "example",
      title: String.raw`A projection in coordinates`,
      problem: String.raw`Project the $x$-axis onto the line $x=1$ from $O=(0,2)$. Find where the points $A$, $B$, $C$, $D$ at $x=-1,1,2,4$ go, and compare the cross ratios.`,
      solution: String.raw`The line from $(0,2)$ to $(t,0)$ is $y=2-\tfrac{2x}t$, which meets $x=1$ at height
$$s=\frac{2t-2}t.$$
This has the form of {{ref:projection}} with $\alpha\delta-\beta\gamma=2\cdot0-(-2)\cdot1=2$. The four points go to heights $4$, $0$, $1$, $\tfrac32$ ({{ref:fig:proj}}). Then
$$(-1,1;2,4)=\frac31\bigg/\frac53=\frac95,$$
$$(4,0;1,\tfrac32)=\frac{-3}{1}\bigg/\frac{-5/2}{3/2}=\frac95,$$
as {{ref:crossratio}} says. The ratio $\tfrac{AB}{BC}$ is $2$ before and $\tfrac41$ after, so ordinary ratios are not kept.

Two points are exceptional. The point $t=0$ is joined to $O$ by the line $x=0$, parallel to $x=1$, so it has no image. The height $s=2$ is never reached, because the line through $O$ parallel to the $x$-axis never meets it. The order also changes across the exception: $A$ is left of the origin, and its image $A'$ is the highest of the four.

{{fig:proj}}`
    },
    "c-pole": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`The points of the $x$-axis are projected from $O=(3,1)$ onto the line $y=x$. Which point has no image?`,
      choices: [String.raw`$(0,0)$`, String.raw`$(3,0)$`, String.raw`$(2,0)$`, String.raw`Every point has an image.`],
      solution: String.raw`The point $(2,0)$ ({{ref:fig:c-pole}}). The line from $(t,0)$ to $(3,1)$ has slope $\tfrac1{3-t}$, and it is parallel to $y=x$ when $t=2$. The origin is on both lines, so it is its own image, and the vertical line through $(3,0)$ meets $y=x$ at $(3,3)$.

{{fig:c-pole}}`
    },
    "e-harm": {
      kind: "example",
      title: String.raw`A harmonic pair on a diameter`,
      problem: String.raw`The circle $x^2+y^2=25$ has the diameter $UV$ from $U=(-5,0)$ to $V=(5,0)$. Let $P=(3,0)$. Find the point $Q$ of the $x$-axis whose polar passes through $P$, and check that $(U,V;P,Q)=-1$.`,
      solution: String.raw`The polar of $(q,0)$ is $qx=25$, the vertical line $x=\tfrac{25}q$. It passes through $P$ when $q=\tfrac{25}3$. The tangents from $Q=\bigl(\tfrac{25}3,0\bigr)$ touch at $(3,\pm4)$, on the line $x=3$ ({{ref:fig:harm}}). Then
$$(-5,5;3,\tfrac{25}3)=\frac{8}{-2}\bigg/\frac{40/3}{10/3}=\frac{-4}{4}=-1.$$
In general, on a diameter of radius $R$ the point $p$ and its partner $\tfrac{R^2}p$ give $(-R,R;p,\tfrac{R^2}p)=-1$, for every $p$ other than $0$ and $\pm R$. This is {{ref:harmonic}} with $M$ at the center. At $p=0$ the partner would be at infinity, and at $p=\pm R$ the two points coincide.

{{fig:harm}}`
    },
    "e-cyclic": {
      kind: "example",
      title: String.raw`A constant quotient on a diameter`,
      problem: String.raw`On the unit circle let $A=(-1,0)$, $B=(1,0)$, and let $C$ and $D$ be the points of the upper half at $120^\circ$ and $60^\circ$. For $P$ on the lower half, $PC$ and $PD$ meet $AB$ at $P_1$ and $P_2$. Find the constant value of $\tfrac{AP_1}{P_1B}\big/\tfrac{AP_2}{P_2B}$. If $AP_1=\tfrac12$, find $AP_2$.`,
      solution: String.raw`The chords are $CA=2\sin30^\circ=1$, $CB=2\sin60^\circ=\sqrt3$, $DA=\sqrt3$ and $DB=1$. By {{ref:quotient}},
$$\frac{AP_1}{P_1B}\bigg/\frac{AP_2}{P_2B}=\frac{CA\cdot DB}{CB\cdot DA}=\frac13$$
for every $P$ on the lower arc ({{ref:fig:cyclic}}).

If $AP_1=\tfrac12$, then $P_1B=\tfrac32$ and $\tfrac{AP_1}{P_1B}=\tfrac13$, so $\tfrac{AP_2}{P_2B}=1$. Since $AB=2$, we get $AP_2=1$: the point $P_2$ is the center. We never had to find $P$.

{{fig:cyclic}}`
    },
    "p-recover": {
      kind: "practice",
      answer: "5",
      problem: String.raw`Four points on a line, at positions $0$, $1$, $3$, $5$, are projected from a point onto another line, where their images are at positions $0$, $2$, $4$ and $y$, in that order. Find $y$.`,
      solution: String.raw`By {{ref:crossratio}},
$$(0,2;4,y)=(0,1;3,5)=\frac32\bigg/\frac54=\frac65.$$
The left side is $\tfrac42\big/\tfrac{y}{y-2}=\tfrac{2(y-2)}y$, so $10(y-2)=6y$ and $y=5$ ({{ref:fig:p-recover}}).

{{fig:p-recover}}`
    },
    "p-bmt17": {
      kind: "practice",
      slug: "2017-bmt-geometry-9",
      answer: "2sqrt(5)/5",
      hints: [String.raw`Which line is the polar of $D$, and where does the secant $DBC$ meet it?`, String.raw`Is there a pair of similar triangles with a vertex at $D$?`],
      solution: String.raw`The tangents from $D$ touch at $A$ and $E$, so $AE$ is the polar of $D$. The secant $DBC$ meets it at $F$, and by {{ref:harmonic}}, $(B,C;F,D)=-1$. For $F$ between $B$ and $C$ and $D$ outside, this says $\tfrac{BF}{FC}=\tfrac{DB}{DC}$, so $\tfrac{DB}{DC}=\tfrac45$.

The tangent $DA$ makes triangles $DAB$ and $DCA$ similar, since they share the angle at $D$ and $\angle DAB=\angle DCA$ by the tangent-chord angle. So $\tfrac{DB}{DA}=\tfrac{DA}{DC}=\tfrac{AB}{AC}$, and multiplying, $\tfrac{DB}{DC}=\bigl(\tfrac{AB}{AC}\bigr)^2$. Hence $\tfrac{AB}{AC}=\tfrac2{\sqrt5}$.

By the law of sines, $\sin C=\tfrac{AB}{AC}\sin B=\tfrac2{\sqrt5}\sin B\le\tfrac2{\sqrt5}$, with equality when $\angle B=90^\circ$. That triangle works: with $AB=2$ and $BC=1$ the whole configuration exists and gives $\tfrac{BF}{FC}=\tfrac45$ ({{ref:fig:bmt17}}). The maximum is $\dfrac{2}{\sqrt5}=\dfrac{2\sqrt5}5$.

{{fig:bmt17}}`
    },
    "p-pumac15": {
      kind: "practice",
      slug: "2015-pumac-division-a-geometry-8",
      prompt: "Enter $a+b$.",
      answer: "49",
      solution: String.raw`__Two harmonic points on $AD$.__ The tangents from $A$ touch the incircle at $E$ and $F$, so $EF$ is the polar of $A$ ({{ref:polar}}). Let $AD$ meet $EF$ at $Q$. The line $AD$ meets the circle at $P$ and $D$, so by {{ref:harmonic}} $(P,D;A,Q)=-1$.

__A point to project from.__ The tangents at $P$ and at $D$ are the lines $MN$ and $BC$. Let them meet at $R$. The polar of $R$ is their chord of contact $PD$, which passes through $A$. By reciprocity $R$ lies on the polar of $A$, which is $EF$. So the four lines $RP$, $RD$, $RA$, $RQ$ are $MN$, $BC$, $RA$ and $EF$.

__Projecting onto the sides.__ From $R$, the points $P,D,A,Q$ go to $M,B,A,F$ on line $AB$ and to $N,C,A,E$ on line $AC$. The cross ratio is kept ({{ref:crossratio}}), so
$$(M,B;A,F)=-1,\qquad (N,C;A,E)=-1.$$

__Lengths.__ Measure from $A$ and let $AE=AF=x$. With $AM=m$ and $AB=8$, the first relation is
$$\frac{0-m}{0-8}=-\frac{x-m}{x-8},$$
which simplifies to $\frac2x=\frac1m+\frac18$. In the same way the second gives $\frac2x=\frac14+\frac1{10}=\frac7{20}$. So
$$\frac1m=\frac7{20}-\frac18=\frac9{40},$$
and $AM=\frac{40}9$. The answer is $40+9=\boxed{49}$.`
    },
    "p-pumac17": {
      kind: "practice",
      slug: "2017-pumac-division-a-geometry-7",
      answer: "153",
      solution: String.raw`Let $L=AB$. By Ptolemy's theorem in $ACDB$, $CB\cdot DA=AC\cdot DB+CD\cdot AB=35+6L$. By {{ref:quotient}}, every point $X$ of the arc gives
$$\frac{AX_1}{X_1B}\bigg/\frac{AX_2}{X_2B}=\frac{CA\cdot DB}{CB\cdot DA}=\frac{35}{35+6L}.$$
For $P$, $AP_1=3$ and $AP_2=L-4$, so
$$\frac{3}{L-3}\cdot\frac{4}{L-4}=\frac{35}{35+6L}.$$
This gives $35L^2-317L=0$, so $L=\tfrac{317}{35}$. (Given $L$, the point $P_1$ fixes $P$, and then $P_2$ must be where the problem says, which is why $P$ is unique.)

As $X$ moves toward $B$, both $X_1$ and $X_2$ move toward $B$. Since $Q_1$ is closer to $B$ than $P_1$, the point $Q_2$ is $2$ closer to $B$ than $P_2$, so $Q_2B=2$ and $AQ_2=L-2=\tfrac{247}{35}$ ({{ref:fig:pumac17}}). Then
$$\frac{AQ_1}{Q_1B}=\frac{35}{35+6L}\cdot\frac{L-2}{2}=\frac{1225}{3127}\cdot\frac{247}{70}=\frac{8645}{6254},$$
so $AQ_1=L\cdot\tfrac{8645}{14899}=\tfrac{247}{47}$, since $14899=47\cdot317$. Finally $P_1Q_1=\tfrac{247}{47}-3=\tfrac{106}{47}$, and $p+q=153$.

{{fig:pumac17}}`
    },
    "e-family": {
      kind: "example",
      title: String.raw`Counting members through points of one vertical line`,
      problem: String.raw`For the family $y=2t^2x-t^4$ with $-1\le t\le1$, take the point $H=(\tfrac12,h)$. For each real $h$, how many distinct lines of the family pass through $H$, and how many values of $t$ give them?`,
      solution: String.raw`With $a=t^2$, {{ref:count}} gives the equation $a^2-a+h=0$, with roots $a=\tfrac12\pm\sqrt{\tfrac14-h}$.
1. If $h>\tfrac14$, there are no real roots and no lines.
2. If $h=\tfrac14$, the double root $a=\tfrac12$ gives one line, from the two parameters $t=\pm\tfrac1{\sqrt2}$. This is the point $M$ on the arc.
3. If $0<h<\tfrac14$, both roots lie strictly between $0$ and $1$. They give two lines, and each comes from two values of $t$, so four parameters in all. For $h=\tfrac4{25}$ the roots are $a=\tfrac15$ and $a=\tfrac45$ ({{ref:fig:family}}).
4. If $h=0$, the roots are $a=0$ and $a=1$. Two lines, from the three parameters $t=0$ and $t=\pm1$. This is the opening problem.
5. If $h<0$, the roots are $\tfrac12\pm\sqrt{\tfrac14-h}$ with the square root larger than $\tfrac12$, so one root is negative and the other is larger than $1$. No lines.

The count of lines and the count of parameters differ, and a question has to say which it wants. Each line has its own slope $2a$, so two different roots always give two different lines.

{{fig:family}}`
    },
    "c-family1": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`In the family $y=2t^2x-t^4$, $-1\le t\le1$, how many values of $t$ give a line through $(\tfrac14,0)$?`,
      choices: [String.raw`$2$`, String.raw`$3$`, String.raw`$4$`, String.raw`$1$`],
      solution: String.raw`Three ({{ref:fig:c-family1}}). With $a=t^2$ the condition is $0=\tfrac a2-a^2$, so $a=0$ or $a=\tfrac12$, and both are in $[0,1]$. The value $a=\tfrac12$ comes from two parameters, $t=\pm\tfrac{\sqrt2}2$, but $a=0$ comes from $t=0$ alone.

{{fig:c-family1}}`
    },
    "c-family2": {
      kind: "checkpoint",
      answer: "A",
      q: String.raw`In the same family, how many lines pass through $(-1,\tfrac12)$?`,
      choices: [String.raw`$0$`, String.raw`$1$`, String.raw`$2$`, String.raw`$4$`],
      solution: String.raw`None ({{ref:fig:c-family2}}). With $a=t^2$ the condition is $a^2+2a+\tfrac12=0$, with roots $a=-1\pm\tfrac{\sqrt2}2$. Both are real, since two tangents to the whole parabola pass through the point, but both are negative, and $a=t^2$ must be in $[0,1]$.

{{fig:c-family2}}`
    },
    "p-count": {
      kind: "practice",
      answer: "1",
      problem: String.raw`How many distinct lines of the family $y=2t^2x-t^4$, $-1\le t\le1$, pass through the point $(\tfrac34,\tfrac14)$?`,
      solution: String.raw`The equation is $a^2-\tfrac32a+\tfrac14=0$, so $a=\tfrac{3\pm\sqrt5}4$, about $0.19$ and $1.31$ ({{ref:fig:p-count}}). Only the first is in $[0,1]$, so exactly $1$ line passes through the point. The point is below the arc but above the end member $y=2x-1$, which is why one root escapes.

{{fig:p-count}}`
    },
    "p-area": {
      kind: "practice",
      answer: "1/12",
      problem: String.raw`Find the area of the set of points that lie on exactly two distinct lines of the family $y=2t^2x-t^4$, $-1\le t\le1$.`,
      solution: String.raw`By {{ref:count}}, the points are those with $0<X<1$, $Y<X^2$, $Y\ge0$ and $Y\ge2X-1$. This is the region under the arc $y=x^2$ from $x=0$ to $x=1$, minus the part under the line $y=2x-1$ ({{ref:fig:region}}). The region under the arc is the triangle with vertices $(0,0)$, $(1,0)$, $(1,1)$, of area $\tfrac12$, minus the parabolic segment cut off by $y=x$, of area $\tfrac16$ by the segment formula (G3.6.2). So it has area $\tfrac13$. The part removed is the triangle with vertices $(\tfrac12,0)$, $(1,0)$, $(1,1)$, of area $\tfrac14$. So the area is $\tfrac13-\tfrac14=\tfrac1{12}$.

{{fig:region}}`
    },
    "p-pumac08": {
      kind: "practice",
      slug: "2008-pumac-division-b-geometry-7",
      answer: "12",
      solution: String.raw`Let $P=(x,y)$, $F_1=(5,5)$, $F_2=(-5,-5)$, and $d=5x+5y$. On the circle,
$$PF_1^2=250-2d,\qquad PF_2^2=250+2d,$$
and $d$ runs over $[-100,100]$, since $|d|\le|OP|\cdot|OF_1|=100$. With $S=PF_1+PF_2$,
$$S^2=500+2\sqrt{250^2-4d^2}.$$
As $d$ runs from $0$ to $\pm100$, $S^2$ falls from $1{,}000$ to $800$. So $S$ runs over $[20\sqrt2,10\sqrt{10}]$, about $[28.3,31.6]$, and the integer values are $29$, $30$, $31$.

For each such $n$, the equation $S=n$ gives $4d^2=250^2-\bigl(\tfrac{n^2-500}2\bigr)^2$, which has two solutions $d=\pm d_n$ with $0<d_n<100$. Each line $5x+5y=d$ with $|d|<100$ meets the circle in two points. So each $n$ gives $4$ points, and the answer is $3\cdot4=12$. In the language of this chapter, the ellipse with foci $F_1$, $F_2$ and focal sum $n$ meets the circle in four points ({{ref:fig:pumac08}}).

{{fig:pumac08}}`
    },
    "e-aime25": {
      kind: "example",
      slug: "2025-aime-i-9",
      title: String.raw`A turned parabola and its mirror line`,
      solution: String.raw`The turn $R$ by $60^\circ$ about $O$ is the reflection in the $y$-axis followed by the reflection in the line through $O$ at $120^\circ$, the line $y=-\sqrt3x$, since two reflections in lines at angle $30^\circ$ make a turn by $60^\circ$. The parabola $y=x^2-4$ is its own mirror image in the $y$-axis. So its image under $R$ is its mirror image in the line $\ell:y=-\sqrt3x$.

A common point $P$ is therefore a point of the parabola whose reflection in $\ell$ is also on the parabola. Either $P$ is on $\ell$, or $P$ and its reflection form a pair of common points swapped by the reflection.

On $\ell$, substituting $y=-\sqrt3x$ gives $x^2+\sqrt3x-4=0$, so $x=\tfrac{-\sqrt3\pm\sqrt{19}}2$. The positive root gives
$$P=\Bigl(\tfrac{\sqrt{19}-\sqrt3}2,\ \tfrac{3-\sqrt{57}}2\Bigr),$$
in the fourth quadrant. The other root gives a point in the second quadrant.

The full intersection equation is a quartic in $x$, and $x^2+\sqrt3x-4$ is one factor of it. The other factor is $3x^2-\sqrt3x-10$, with roots about $2.14$ and $-1.56$. On the parabola these are the points about $(2.14,0.57)$ and $(-1.56,-1.57)$, in the first and third quadrants ({{ref:fig:aime25}}). So $P$ is the only common point in the fourth quadrant, its $y$-coordinate is $\tfrac{3-\sqrt{57}}2$, and $a+b+c=3+57+2=\boxed{62}$.

{{fig:aime25}}`
    },
    "e-hmmt05": {
      kind: "example",
      slug: "2005-hmmt-february-algebra-6",
      title: String.raw`Two parabolas through a pair of lines`,
      solution: String.raw`Write $f=x^2-x-y-4$ and $g=y^2-y+15x-36$. The matrices of {{ref:pencil}} are
$$M_f=\begin{pmatrix}1&0&-\tfrac12\\0&0&-\tfrac12\\-\tfrac12&-\tfrac12&-4\end{pmatrix},$$
$$M_g=\begin{pmatrix}0&0&\tfrac{15}2\\0&1&-\tfrac12\\\tfrac{15}2&-\tfrac12&-36\end{pmatrix}.$$
Setting $\det(M_f+\lambda M_g)=0$ and solving gives $\lambda=-\tfrac15$ and $\lambda=-\tfrac19$. Take $\lambda=-\tfrac19$ and clear the fraction:
$$\begin{aligned}9f-g&=9x^2-24x-y^2-8y\\&=(3x+y)(3x-y-8).\end{aligned}$$
Every common point lies on one of these lines ({{ref:fig:hmmt05}}).
1. On $y=-3x$, the equation $f=0$ becomes $x^2+2x-4=0$, so $x=-1\pm\sqrt5$.
2. On $y=3x-8$, it becomes $x^2-4x+4=0$, so $x=2$ twice: the line touches the first parabola at $(2,-2)$.

At each of these points $f=0$ and $9f-g=0$, so $g=0$ as well. The distinct points have $x$-coordinates $-1+\sqrt5$, $-1-\sqrt5$ and $2$, and their sum is $\boxed0$. The word distinct matters: counting the double root twice would give $2$.

The other value works too: $5f-g=5(x-2)^2-(y+2)^2$ is a pair of lines through $(2,-2)$.

{{fig:hmmt05}}`
    },
    "c-circles": {
      kind: "checkpoint",
      answer: "D",
      q: String.raw`The curves $x^2+4y^2=20$ and $xy=4$ meet in four points. Which combination of the two equations is a pair of lines through those points?`,
      choices: [String.raw`The first plus the second`, String.raw`The first minus the second`, String.raw`The first plus twice the second`, String.raw`The first plus four times the second`],
      solution: String.raw`The first plus four times the second is $x^2+4xy+4y^2=36$, that is, $(x+2y)^2=36$, the two parallel lines $x+2y=\pm6$ ({{ref:fig:c-circles}}). The combination with $-4$ also works, giving $x-2y=\pm2$. The four lines meet at the four points $(4,1)$, $(2,2)$, $(-4,-1)$, $(-2,-2)$. The other choices are curves through the four points that do not split.

{{fig:c-circles}}`
    },
    "p-swap": {
      kind: "practice",
      answer: "3sqrt(5)",
      problem: String.raw`The parabolas $y=x^2-2$ and $x=y^2-2$ meet in four points. Find the area of the quadrilateral with these four points as vertices.`,
      solution: String.raw`Subtracting $x=y^2-2$ from $y=x^2-2$ gives $y-x=x^2-y^2$, so
$$(y-x)(1+x+y)=0.$$
On $y=x$: $x^2-x-2=0$, so the points are $(2,2)$ and $(-1,-1)$. On $x+y=-1$: $x^2+x-1=0$, so the points are $\bigl(\tfrac{-1+\sqrt5}2,\tfrac{-1-\sqrt5}2\bigr)$ and the same point with coordinates swapped ({{ref:fig:swap}}).

The two pairs lie on perpendicular lines that cross at $(-\tfrac12,-\tfrac12)$, which is between the points of each pair, so they are the diagonals of a convex quadrilateral. Their lengths are $3\sqrt2$ and $\sqrt{10}$, and the area is $\tfrac12\cdot3\sqrt2\cdot\sqrt{10}=3\sqrt5$.

{{fig:swap}}`
    },
    "p-fourcircle": {
      kind: "practice",
      answer: "25pi/2",
      problem: String.raw`The parabolas $y=x^2-5$ and $x=y^2-4y-1$ meet in four points, and one circle passes through all four. Find the area of the circle.`,
      solution: String.raw`Finding the four points leads to a quartic. The pencil gives the circle without them.

Write the curves as $x^2-y-5=0$ and $y^2-4y-x-1=0$. A common point satisfies every combination of the two equations. In a circle $x^2$ and $y^2$ have equal coefficients, so add the equations with equal weights:
$$x^2+y^2-x-5y-6=0,$$
that is,
$$\left(x-\tfrac12\right)^2+\left(y-\tfrac52\right)^2=6+\tfrac14+\tfrac{25}4=\tfrac{25}2.$$

This circle contains all four points ({{ref:fig:p-fourcircle}}), and only one circle can pass through more than two given points. Its area is $\frac{25\pi}2$.

{{fig:p-fourcircle}}`
    },
    "p-ahsme56": {
      kind: "practice",
      slug: "1956-ahsme-29",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`Adding and subtracting $2xy=24$ gives $(x+y)^2=49$ and $(x-y)^2=1$. So $x+y=\pm7$ and $x-y=\pm1$, and the four points are $(4,3)$, $(3,4)$, $(-4,-3)$, $(-3,-4)$ ({{ref:fig:ahsme56}}). Joined in this order, the sides have lengths $\sqrt2$, $7\sqrt2$, $\sqrt2$, $7\sqrt2$, and the diagonals are diameters of the circle, so they are equal and bisect each other. The figure is a rectangle that is not a square, choice D.

{{fig:ahsme56}}`
    },
    "e-midpt": {
      kind: "example",
      title: String.raw`Midpoints of chords through an outside point`,
      problem: String.raw`Lines through $Q=(4,0)$ that meet the circle $x^2+y^2=4$ in two points cut chords of it. Find the set of midpoints of these chords, and its length.`,
      solution: String.raw`Let $M$ be the midpoint of a chord. If $M\ne O$, the segment $OM$ is perpendicular to the chord, so $\angle OMQ=90^\circ$ and $M$ is on the circle with diameter $OQ$,
$$(x-2)^2+y^2=4.$$
If $M=O$, the chord is a diameter along the $x$-axis, and $O$ is on this circle too.

Now the converse, which is where the exclusions come from. Take a point $M$ of the circle $(x-2)^2+y^2=4$. The line $QM$ cuts a chord of $x^2+y^2=4$ only if $M$ is strictly inside that circle. Then $OM\perp QM$ makes $M$ the midpoint of the chord.

The two circles meet where $x=1$, at $E_1=(1,\sqrt3)$ and $E_2=(1,-\sqrt3)$. The line $x=1$ is the polar of $Q$, and $QE_1$, $QE_2$ are the tangents from $Q$: they give no chord. So the set of midpoints is the arc of $(x-2)^2+y^2=4$ from $E_1$ through $O$ to $E_2$, without its ends ({{ref:fig:midpt}}).

Seen from the center $(2,0)$, the points $E_1$ and $E_2$ are at angles $120^\circ$ and $240^\circ$, so the arc has angle $120^\circ$ and length $\tfrac13\cdot2\pi\cdot2=\tfrac{4\pi}3$. Leaving out the two ends does not change the length, but a question about the set itself must leave them out.

{{fig:midpt}}`
    },
    "e-chmmc19": {
      kind: "example",
      slug: "2019-chmmc-individual-5",
      title: String.raw`A baton between two tracks`,
      solution: String.raw`Put the inner end at angle $\alpha$ on the circle of radius $\sqrt3$ and the outer end at angle $\beta$ on the circle of radius $2$. The length condition is
$$3+4-4\sqrt3\cos(\beta-\alpha)=1,$$
so $\cos(\beta-\alpha)=\tfrac{\sqrt3}2$ and the ends are $30^\circ$ apart as seen from $O$. Since $(\sqrt3)^2+1^2=2^2$, the angle at the inner end is right: the baton is always tangent to the inner track ({{ref:fig:chmmc19}}).

The difference $\beta-\alpha$ is $30^\circ$ or $-30^\circ$, and it cannot switch during a motion, because it would have to pass through values whose cosine is not $\tfrac{\sqrt3}2$. By symmetry, take $\beta=\alpha-30^\circ$. Both ends must stay on their tracks, so $0^\circ\le\beta$ and $\alpha\le180^\circ$, which allows $\alpha$ to run over $[30^\circ,180^\circ]$, a range of $150^\circ$.

In polar coordinates the motion is a rotation about $O$, so one coordinate is constant along it. The point of the baton at distance $\rho$ from $O$, for $\sqrt3\le\rho\le2$, is at a fixed angle behind $\alpha$. As $\alpha$ runs over its range, that point sweeps an arc of $150^\circ$ on the circle of radius $\rho$. Any motion sweeps part of this region, and the full motion from one end to the other sweeps all of it. The area is
$$\frac{150}{360}\cdot\pi\bigl(2^2-(\sqrt3)^2\bigr)=\boxed{\frac{5\pi}{12}}.$$

{{fig:chmmc19}}`
    },
    "c-closure": {
      kind: "checkpoint",
      answer: "A",
      q: String.raw`A point $Q$ runs along the line $x=1$, and $P$ is the point of ray $OQ$ with $OP\cdot OQ=4$. Which describes the set of positions of $P$?`,
      choices: [String.raw`Every point of the circle $(x-2)^2+y^2=4$ except $O$.`, String.raw`Every point of the circle $(x-2)^2+y^2=4$.`, String.raw`Only the points of that circle with $x\ge1$.`, String.raw`Only the point $(4,0)$.`],
      solution: String.raw`If $Q=(1,s)$, then $P=\tfrac{4}{1+s^2}(1,s)$. This satisfies $(x-2)^2+y^2=4$, and every point of the circle other than $O$ is reached, by the $s$ with slope $\tfrac yx$ ({{ref:fig:closure}}). The point $O$ would need $Q$ at infinity, so it is a point of the closure but not of the locus.

{{fig:closure}}`
    },
    "p-bmt25": {
      kind: "practice",
      slug: "2025-bmt-geometry-6",
      answer: "9pi*sqrt(65)/4",
      solution: String.raw`A circle of radius $r$ centered at $X$ is internally tangent to $O$ when $XO=8-r$ and externally tangent to $I$ when $XI=1+r$. So $XO+XI=9$, and $X$ is on the ellipse with foci $O$ and $I$, which are $4$ apart, and major axis $9$ ({{ref:fig:bmt25}}).

Conversely, every point of that ellipse is a center. Set $r=XI-1$. On the ellipse $XI\ge\tfrac92-2=\tfrac52$, so $r>0$, and then $XO=9-XI=8-r$. So the curve is the whole ellipse, with $a=\tfrac92$, $c=2$ and $b=\sqrt{a^2-c^2}=\tfrac{\sqrt{65}}2$. The area is $\pi ab=\tfrac{9\sqrt{65}}4\pi$.

{{fig:bmt25}}`
    },
    "p-inverse": {
      kind: "practice",
      answer: "2pi",
      problem: String.raw`Let $O=(0,0)$. The point $P$ moves along the segment from $(2,0)$ to $(2,2\sqrt3)$, and $Q$ is the point of the ray $OP$ with $OP\cdot OQ=12$. Find the length of the path of $Q$.`,
      solution: String.raw`The construction turns about $O$, so use polar coordinates. If $P$ is in the direction $\theta$, then $OP=\frac2{\cos\theta}$, and $Q$ has $r=6\cos\theta$.

__The curve.__ Multiplying by $r$, $x^2+y^2=6x$, that is, $(x-3)^2+y^2=9$. So $Q$ is always on the circle with center $N=(3,0)$ and radius $3$.

__Which part.__ $P$ covers only a segment. Its ends have directions $0^\circ$ and $60^\circ$, since $\tan60^\circ=\frac{2\sqrt3}2$. So $\theta$ takes exactly the values from $0^\circ$ to $60^\circ$, and $Q$ goes from $(6,0)$ to the point at distance $6\cos60^\circ=3$ from $O$ ({{ref:fig:p-inverse}}).

{{fig:p-inverse}}

__Its length.__ The angle $\theta$ at $O$ is an inscribed angle of the circle, so the central angle at $N$ is twice as large. The arc has central angle $120^\circ$ and length $\frac13\cdot6\pi=2\pi$.`
    },
    "p-aime92": {
      kind: "practice",
      slug: "1992-aime-13",
      answer: "820",
      solution: String.raw`Put $A=(0,0)$, $B=(9,0)$ and $C=(x,y)$. The condition $41\,BC=40\,AC$ becomes $1{,}681\bigl((x-9)^2+y^2\bigr)=1{,}600(x^2+y^2)$, or
$$81x^2+81y^2-30{,}258x+136{,}161=0.$$
This is a circle with center $(\tfrac{1{,}681}9,0)$ on line $AB$ and radius $\tfrac{1{,}640}9$ ({{ref:fig:aime92}}). The height of $C$ above $AB$ is at most the radius, and the top point $C_0$ of the circle is a genuine triangle vertex, since it is off line $AB$. So the largest area is $\tfrac12\cdot9\cdot\tfrac{1{,}640}9=820$.

{{fig:aime92}}`
    },
    "e-bmt19": {
      kind: "example",
      slug: "2019-bmt-geometry-10",
      title: String.raw`Exactly one point means tangent circles`,
      solution: String.raw`Put $B=(-6,0)$, $C=(6,0)$ and $A=(0,h)$ with $h>0$. A $3$-$4$-$5$ point is a point on both of these circles:
1. $AP:BP=3:4$, that is $16AP^2=9BP^2$. This is a circle with center $\bigl(\tfrac{54}7,\tfrac{16h}7\bigr)$ and radius $r_1=\tfrac{12}7w$, where $w=\sqrt{h^2+36}$.
2. $BP:CP=4:5$, that is $25BP^2=16CP^2$. This is $x^2+y^2+\tfrac{164}3x+36=0$, with center $(-\tfrac{82}3,0)$ and radius $r_2=\tfrac{80}3$.

Two circles meet in $0$, $1$ or $2$ points, and in exactly one when they are tangent. With $d$ the distance between the centers, a computation gives
$$d^2-r_1^2-r_2^2=\frac{16(h^2+180)}7,\qquad 2r_1r_2=\frac{640w}7.$$
Internal tangency needs $d^2-r_1^2-r_2^2=-2r_1r_2$, which is impossible because the left side is positive. External tangency needs $h^2+180=40w$. Since $h^2=w^2-36$, this is
$$w^2-40w+144=0,$$
so $w=4$ or $w=36$. But $w>6$, so $w=36$, $h^2=1260$ and $h=6\sqrt{35}$ ({{ref:fig:bmt19}}). The area is $\tfrac12\cdot12\cdot6\sqrt{35}=\boxed{36\sqrt{35}}$.

Both directions are covered. A triangle with exactly one $3$-$4$-$5$ point must have tangent circles, which forces this $h$. For this $h$ the circles are tangent, so there is exactly one such point.

{{fig:bmt19}}`
    },
    "e-unique": {
      kind: "example",
      title: String.raw`A unique member without a tangency`,
      problem: String.raw`How many lines of the family $y=2t^2x-t^4$, $-1\le t\le1$, pass through $(2,3)$? Find them.`,
      solution: String.raw`By {{ref:count}} with $X=2$, $Y=3$, the equation is $a^2-4a+3=0$, with roots $a=1$ and $a=3$. The discriminant is positive, but only $a=1$ is in $[0,1]$. So exactly one line passes through $(2,3)$: the line $y=2x-1$, from $t=1$ and $t=-1$.

The geometric route gives the same count. By {{ref:contact}}, the two tangents of the whole parabola through $(2,3)$ touch it where the chord of contact $y=4x-3$ meets it, at $x=1$ and $x=3$. Only the contact point $(1,1)$ is on the arc ({{ref:fig:unique}}). The member is unique, but it is not a tangency of two curves. The second solution was removed by the range of the parameter.

{{fig:unique}}`
    },
    "p-quarter": {
      kind: "practice",
      answer: "1",
      problem: String.raw`For $0\le\theta\le\tfrac\pi2$, the line $x\cos\theta+y\sin\theta=1$ is tangent to the unit circle at a point of the quarter arc in the first quadrant. How many of these lines pass through $(2,1)$?`,
      solution: String.raw`The condition is $2\cos\theta+\sin\theta=1$. With $c=\cos\theta$, we need $\sin\theta=1-2c$ and $c^2+(1-2c)^2=1$, so $5c^2-4c=0$ and $c=0$ or $c=\tfrac45$. For $c=0$, $\sin\theta=1$ and $\theta=\tfrac\pi2$. For $c=\tfrac45$, $\sin\theta=-\tfrac35$, which is outside the range. So $1$ line passes through the point.

Geometrically, by {{ref:polar}} the tangents through $(2,1)$ touch at the points of the polar $2x+y=1$, namely $(0,1)$ and $(\tfrac45,-\tfrac35)$, and only $(0,1)$ is on the quarter arc ({{ref:fig:quarter}}).

{{fig:quarter}}`
    },
    "p-onecircle": {
      kind: "practice",
      answer: "13/6",
      problem: String.raw`For exactly one number $k>0$ there is only one circle that passes through $(0,k)$ and $(4,3)$ and is tangent to the $x$-axis. Find the radius of that circle.`,
      solution: String.raw`A circle tangent to the $x$-axis and passing through a point above it has its center at $(h,r)$ with $r>0$, where $r$ is the radius. The two points give
$$\begin{gathered}h^2+(k-r)^2=r^2,\\(h-4)^2+(3-r)^2=r^2,\end{gathered}$$
that is, $2kr=h^2+k^2$ and $6r=(h-4)^2+9$.

__One equation for $h$.__ Eliminate $r$: $3\left(h^2+k^2\right)=k\left((h-4)^2+9\right)$, or
$$(3-k)h^2+8kh+3k^2-25k=0.$$
Each real root $h$ gives one circle, since $r$ is then determined and positive.

__When is there only one root?__ If $k\ne3$, a quarter of the discriminant is
$$\begin{aligned}&16k^2-(3-k)\left(3k^2-25k\right)\\&\quad=3k\left(k^2-6k+25\right)=3k\left((k-3)^2+16\right).\end{aligned}$$
This is positive for every $k>0$, so there are always two circles and never a tangency of the usual kind. The single circle appears at $k=3$, where the equation has degree one: $24h-48=0$ and $h=2$. Then $6r=4+9$ and $r=\frac{13}6$.

{{fig:p-onecircle}}

The picture says why. For $k\ne3$ the line through the two points meets the $x$-axis at a point $T$, and by the power of $T$ the tangent point can lie at the same distance on either side of $T$ ({{ref:fig:p-onecircle}}). When the line is parallel to the axis there is no $T$, and one of the circles is lost.`
    },
    "p-twoway": {
      kind: "practice",
      answer: "2",
      problem: String.raw`Let $A=(-3,0)$ and $B=(3,0)$. How many points $P$ of the circle $x^2+y^2=25$ have $PA+PB=10$?`,
      solution: String.raw`The analytic route: the points with $PA+PB=10$ form the ellipse with $a=5$, $c=3$, $b=4$, which is $\tfrac{x^2}{25}+\tfrac{y^2}{16}=1$. Subtracting it from $\tfrac{x^2+y^2}{25}=1$ gives $y^2\bigl(\tfrac1{25}-\tfrac1{16}\bigr)=0$, so $y=0$ and $P=(\pm5,0)$ ({{ref:fig:twoway}}).

The geometric route: on the circle, $PA^2+PB^2=2(x^2+y^2)+18=68$. If also $PA+PB=10$, then $PA\cdot PB=\tfrac{100-68}2=16$, so $\{PA,PB\}=\{2,8\}$. A point with $PA=2$ and $PB=8$ is on line $AB$, so it is $(-5,0)$, and $PA=8$, $PB=2$ gives $(5,0)$. Either way the answer is $2$.

{{fig:twoway}}`
    },
    "r-rot": {
      kind: "practice",
      answer: "2",
      problem: String.raw`Find the distance between the two vertices of the hyperbola $x^2+4xy+y^2=3$.`,
      solution: String.raw`Since $A=C$, turn the axes by $45^\circ$ ({{ref:rotate}}): $x=\tfrac{u-v}{\sqrt2}$, $y=\tfrac{u+v}{\sqrt2}$. Then $x^2+y^2=u^2+v^2$ and $xy=\tfrac{u^2-v^2}2$, so the curve is $3u^2-v^2=3$. Its vertices are at $u=\pm1$, $v=0$, and the distance between them is $2$ ({{ref:fig:r-rot}}).

{{fig:r-rot}}`
    },
    "r-chord": {
      kind: "practice",
      answer: "3sqrt(2)",
      problem: String.raw`The two tangents from $P=(\tfrac12,-2)$ to the parabola $y=x^2$ touch it at $S$ and $T$. Find $ST$.`,
      solution: String.raw`By {{ref:contact}}, $S$ and $T$ lie on the line $y=2\cdot\tfrac12\cdot x-(-2)=x+2$. It meets $y=x^2$ where $x^2-x-2=0$, at $(-1,1)$ and $(2,4)$ ({{ref:fig:r-chord}}). So $ST=\sqrt{3^2+3^2}=3\sqrt2$.

{{fig:r-chord}}`
    },
    "r-pole": {
      kind: "practice",
      answer: "25",
      problem: String.raw`The line $3x+4y=5$ meets the circle $x^2+y^2=25$ at two points. The tangents at those points meet at $P$. Find $OP$.`,
      solution: String.raw`By {{ref:polar}}, the tangents at the ends of a chord meet at the point whose polar is the chord. The polar of $(u,v)$ is $ux+vy=25$, and $3x+4y=5$ is the same line as $15x+20y=25$. So $P=(15,20)$ and $OP=25$ ({{ref:fig:r-pole}}).

{{fig:r-pole}}`
    },
    "r-cross": {
      kind: "practice",
      answer: "9/2",
      problem: String.raw`Points at positions $0$, $1$, $2$, $3$ on a line are projected from a point onto another line. Their images, in the same order, are at positions $0$, $3$, $4$ and $y$. Find $y$.`,
      solution: String.raw`By {{ref:crossratio}}, $(0,3;4,y)=(0,1;2,3)$ ({{ref:fig:r-cross}}). The right side is $\tfrac21\big/\tfrac32=\tfrac43$, and the left side is $\tfrac41\big/\tfrac{y}{y-3}=\tfrac{4(y-3)}y$. So $3(y-3)=y$ and $y=\tfrac92$.

{{fig:r-cross}}`
    },
    "r-family": {
      kind: "practice",
      answer: "1",
      problem: String.raw`How many distinct lines of the family $y=2t^2x-t^4$, $-1\le t\le1$, pass through $(1,\tfrac12)$?`,
      solution: String.raw`By {{ref:count}}, $a^2-2a+\tfrac12=0$, so $a=1\pm\tfrac{\sqrt2}2$. Only $a=1-\tfrac{\sqrt2}2$, about $0.29$, is in $[0,1]$. So $1$ line passes through the point ({{ref:fig:r-family}}).

{{fig:r-family}}`
    },
    "r-hmmt14": {
      kind: "practice",
      slug: "2014-hmmt-november-theme-6",
      answer: "12",
      solution: String.raw`First, two distinct parabolas meet in at most $4$ points. Move the plane so that the first is $y=x^2$. The second has an equation $Ax^2+Bxy+Cy^2+Dx+Ey+F=0$, and substituting $y=x^2$ gives a polynomial in $x$ of degree at most $4$. Each common point gives a root, and different common points have different $x$. If the polynomial were identically zero, the whole first parabola would lie on the second, and the two would be equal. So there are at most $4$ common points, and three pairs give at most $12$ points.

Twelve is reached. Take
$$y=x^2-3,\qquad x=y^2-3,$$
and the parabola $u=2v^2-\tfrac52$ with $u=\tfrac{x+y}{\sqrt2}$ and $v=\tfrac{x-y}{\sqrt2}$, whose axis is the line $y=x$.
1. The first two meet where $(y-x)(x+y+1)=0$: at $(1,-2)$, $(-2,1)$ and the two points of $y=x$ with $x^2-x-3=0$.
2. On the first parabola, the third has equation $g(x)=\tfrac{x+y}{\sqrt2}-(x-y)^2+\tfrac52=0$ with $y=x^2-3$. The values of $g$ at $x=-2,-\tfrac32,-1,\tfrac32,2,3$ alternate in sign: about $-7.2$, $0.3$, $-0.6$, $-2.0$, $3.6$, $-0.1$. That gives $4$ common points.
3. The third parabola is its own mirror image in $y=x$, and the mirror swaps the first two. So the second and third also meet in $4$ points.

None of the four points in the first case is on the third parabola. A point shared by two of the three sets would be on all three parabolas, so the $12$ points are all different ({{ref:fig:r-hmmt14}}).

{{fig:r-hmmt14}}`
    },
    "r-ahsme98": {
      kind: "practice",
      slug: "1998-ahsme-23",
      prompt: "Enter the letter of your choice.",
      answer: "D",
      solution: String.raw`The circles are $(x-6)^2+(y-3)^2=49$ and $(x-2)^2+(y-6)^2=k+40$. Their centers are $5$ apart and the first radius is $7$. Two circles meet exactly when the distance between their centers is between the difference and the sum of the radii, so the second radius $r$ must satisfy $2\le r\le12$ ({{ref:fig:r-ahsme98}}). Then $k=r^2-40$ runs over $[-36,104]$, and $b-a=140$, choice D.

{{fig:r-ahsme98}}`
    },
    "r-ahsme86": {
      kind: "practice",
      slug: "1986-ahsme-26",
      prompt: "Enter the letter of your choice.",
      answer: "C",
      solution: String.raw`Put the right angle at $(p,q)$ and the other vertices at $(p+2b,q)$ and $(p,q+2c)$. The median from $(p,q+2c)$ to $(p+b,q)$ has slope $-\tfrac{2c}b$, and the median from $(p+2b,q)$ to $(p,q+c)$ has slope $-\tfrac c{2b}$. One slope is always four times the other. With one median slope equal to $3$, the other is $12$ or $\tfrac34$.

Both values occur. Choose $b$ and $c$ to give the two slopes, and translate the triangle so that its centroid is the point where $y=3x+1$ meets $y=mx+2$. Both medians pass through the centroid, so they lie on the two lines ({{ref:fig:r-ahsme86}}). So there are $2$ values, choice C.

{{fig:r-ahsme86}}`
    },
    "r-ahsme83": {
      kind: "practice",
      slug: "1983-ahsme-29",
      prompt: "Enter the letter of your choice.",
      answer: "C",
      solution: String.raw`Put $A=(0,0)$, $B=(1,0)$, $C=(1,1)$, $D=(0,1)$ and $P=(x,y)$. Then
$$u^2+v^2-w^2=x^2+(y+1)^2-2,$$
so the condition says that $P$ is on the circle with center $(0,-1)$ and radius $\sqrt2$ ({{ref:fig:r-ahsme83}}). The center is $2$ from $D$, so the farthest point of the circle is $2+\sqrt2$ from $D$, choice C.

{{fig:r-ahsme83}}`
    },
    "r-amc21": {
      kind: "practice",
      slug: "2021-spring-amc-12a-21",
      prompt: "Enter the letter of your choice.",
      answer: "A",
      solution: String.raw`The roots are $1$, $-1\pm\sqrt3i$ and $-2\pm\sqrt2i$, giving the points $(1,0)$, $(-1,\pm\sqrt3)$, $(-2,\pm\sqrt2)$. They are symmetric in the $x$-axis, so the mirror image of $E$ in the $x$-axis is also an ellipse through all five, and by uniqueness it is $E$. So $E$ has the form $Ax^2+Cy^2+Dx=1$ ({{ref:fig:r-amc21}}). The three points with $y\ge0$ give
$$\begin{aligned}A+D&=1,\\A+3C-D&=1,\\4A+2C-2D&=1,\end{aligned}$$
so $A=\tfrac5{14}$, $C=\tfrac37$, $D=\tfrac9{14}$. Multiplying by $14$ and completing the square,
$$5\Bigl(x+\tfrac9{10}\Bigr)^2+6y^2=\tfrac{361}{20}.$$
The squared semi-axes are $\tfrac{361}{100}$ and $\tfrac{361}{120}$, so the eccentricity satisfies $e^2=1-\tfrac{100}{120}=\tfrac16$, and $m+n=7$, choice A.

{{fig:r-amc21}}`
    },
    "r-hmmt09": {
      kind: "practice",
      slug: "2009-hmmt-february-geometry-5",
      answer: "168pi",
      solution: String.raw`Let $O$ be the center of $B$. The tangents from $D$ touch $A$ at points inside $B$, so before they reach $X$ and $Y$. With $XY$ also tangent, $A$ touches the three sides of triangle $DXY$ themselves, so it is the incircle, and $B$ is the circumcircle. Euler's relation gives
$$OC^2=R(R-2r)=6\sqrt7\cdot4\sqrt7=168.$$
So $C$ is on the circle of radius $\sqrt{168}$ about $O$ ({{ref:fig:r-hmmt09}}).

Conversely, every point of that circle is in $L$. An isosceles triangle inscribed in $B$ with a very small apex angle has a very small inradius, and the equilateral one has inradius $3\sqrt7$. By continuity some isosceles triangle has inradius $\sqrt7$, and by Euler its incenter is at distance $\sqrt{168}$ from $O$. Turning it about $O$ moves its incenter to any point of the circle, and its apex serves as $D$. So the boundary of $L$ encloses area $168\pi$.

{{fig:r-hmmt09}}`
    },
    "r-lehigh15": {
      kind: "practice",
      slug: "2015-lehigh-math-contest-37",
      answer: "2pi*sqrt(3)/3",
      hints: [String.raw`A stretch keeps ratios of areas and takes ellipses to ellipses. Which stretch takes the inscribed ellipse to a circle?`],
      solution: String.raw`An affine map, a combination of stretches and turns, multiplies all areas by the same factor and takes ellipses to ellipses and triangles to triangles. Take an ellipse inscribed in the triangle to a circle of radius $r$. The triangle goes to a triangle with that circle as its incircle, and its area is $rs=r^2\sum\cot\tfrac A2$. Since $\cot$ is convex on $(0,\tfrac\pi2)$, this sum is at least $3\cot30^\circ=3\sqrt3$, with equality for the equilateral triangle. So
$$\frac{\text{ellipse}}{\text{triangle}}\le\frac{\pi r^2}{3\sqrt3r^2}=\frac{\pi}{3\sqrt3}.$$
Equality holds for the ellipse that some affine map takes to the incircle of an equilateral triangle: it touches each side at its midpoint and is centered at the centroid $G$ ({{ref:fig:r-lehigh15}}). The triangle with sides $3$, $4$, $5$ has area $6$, so the largest area is $\tfrac{6\pi}{3\sqrt3}=\tfrac{2\sqrt3}3\pi$.

{{fig:r-lehigh15}}`
    },
    "h-bmt13": {
      kind: "practice",
      slug: "2013-bmt-geometry-10",
      answer: "1/110",
      hints: [String.raw`Let $S$ be the point where $EF$ meets $BC$. What is the polar of $S$ for the incircle?`, String.raw`Projection from $T$ takes line $EF$ to line $BC$. Which four points correspond, and what do the two sets of four share?`],
      solution: String.raw`Here $s=26$, so $BD=s-b=10$, $DC=s-c=11$ and $AE=AF=5$. Let $S$ be the point where line $EF$ meets line $BC$.

The polar of $A$ for the incircle is $EF$, and the polar of $D$ is $BC$. The point $S$ is on both, so its polar passes through $A$ and $D$: it is the line $AD$. The line $SEF$ is a secant through $S$, meeting the circle at $E$ and $F$ and the polar of $S$ at $P=EF\cap AD$. By {{ref:harmonic}}, $(E,F;P,S)=-1$.

Now project line $EF$ onto line $BC$ from $T$. This sends $E$ to $E'$, $F$ to $F'$, $P$ to $D$ because $TP$ is the line $AD$, and $S$ to itself ({{ref:fig:bmt13}}). By {{ref:crossratio}}, $(E',F';D,S)=-1$. Measuring positions on $BC$ from $D$, with $E'=e$, $F'=f$, $S=t$, this says
$$\frac ef\cdot\frac{t-f}{t-e}=-1,\quad\text{so}\quad\frac1e+\frac1f=\frac2t.$$

To find $t$, apply Menelaus' theorem to line $EF$ and triangle $ABC$:
$$\frac{BS}{SC}\cdot\frac{CE}{EA}\cdot\frac{AF}{FB}=1,$$
so $\tfrac{BS}{SC}=\tfrac{10}{11}$ with $S$ outside $BC$, beyond $B$. Then $SB=210$ and $DS=220$.

The points $E$ and $F$ are on opposite sides of line $AD$, which passes through $T$, so the rays $TE$ and $TF$ meet $BC$ on opposite sides of $D$. So $e$ and $f$ have opposite signs, and
$$\Bigl|\frac1{DE'}-\frac1{DF'}\Bigr|=\Bigl|\frac1e+\frac1f\Bigr|=\frac2{220}=\frac1{110}.$$

{{fig:bmt13}}`
    },
    "h-aime22": {
      kind: "practice",
      slug: "2022-aime-ii-12",
      answer: "23",
      hints: [String.raw`Where are the foci of the two ellipses, and what does $2a+2b$ measure at a common point?`],
      solution: String.raw`The first ellipse has foci $F_1=(-4,0)$ and $F_2=(4,0)$ and major axis $2a$. The second has foci $G_1=(20,10)$ and $G_2=(20,12)$ and major axis $2b$. A common point $P$ gives
$$\begin{aligned}2a+2b&=(PF_1+PG_1)+(PF_2+PG_2)\\&\ge F_1G_1+F_2G_2,\end{aligned}$$
by the triangle inequality. Here $F_1G_1=26$ and $F_2G_2=20$, so $a+b\ge23$.

Equality needs $P$ on both segments $F_1G_1$ and $F_2G_2$, so at their crossing $P=(14,\tfrac{15}2)$ ({{ref:fig:aime22}}). There $PF_1+PF_2=\tfrac{39}2+\tfrac{25}2=32$ and $PG_1+PG_2=\tfrac{13}2+\tfrac{15}2=14$, so $a=16>4$ and $b=7>1$ are allowed, and both equations hold at $P$. The least value of $a+b$ is $23$.

{{fig:aime22}}`
    },
    "h-aime07": {
      kind: "practice",
      slug: "2007-aime-i-12",
      answer: "875",
      hints: [String.raw`Through which angle does the figure turn, and between which rays does the overlap lie?`, String.raw`At what angle does $AB'$ cross $BC$?`],
      solution: String.raw`The base angles are $75^\circ$, so $C$ is at $75^\circ$ from the $x$-axis and the turn is by $15^\circ$. The turned triangle $AB'C'$ has $AB'=20$ at angle $15^\circ$. The overlap lies in the wedge at $A$ between $AB'$ and $AC$, and it is bounded by $BC$ and $B'C'$ ({{ref:fig:aime07}}). Let $AB'$ meet $BC$ at $P$, let $BC$ and $B'C'$ meet at $X$, and let $B'C'$ meet $AC$ at $Q$. The overlap is triangle $AB'Q$ minus triangle $PB'X$.

In triangle $AB'Q$ the angles are $60^\circ$ at $A$, $75^\circ$ at $B'$ and $45^\circ$ at $Q$. By the law of sines $AQ=20\sqrt2\sin75^\circ=10+10\sqrt3$, so
$$\begin{aligned}[AB'Q]&=\tfrac12\cdot20\cdot(10+10\sqrt3)\sin60^\circ\\&=150+50\sqrt3.\end{aligned}$$

In triangle $ABP$ the angles at $A$ and $B$ are $15^\circ$ and $75^\circ$, so the angle at $P$ is right and $AP=20\cos15^\circ=5\sqrt6+5\sqrt2$. Triangle $PB'X$ has a right angle at $P$ and the angle $75^\circ$ at $B'$, with $PB'=20-5\sqrt6-5\sqrt2$. So
$$[PB'X]=\tfrac12PB'^2\tan75^\circ=\tfrac{2+\sqrt3}2PB'^2.$$
Since $PB'^2=600+100\sqrt3-200\sqrt6-200\sqrt2$, this is
$$750+400\sqrt3-300\sqrt6-500\sqrt2.$$
The overlap is $500\sqrt2-350\sqrt3+300\sqrt6-600$. So $p=500$, $q=-350$, $r=300$, $s=-600$, and $\tfrac{p-q+r-s}2=875$.

{{fig:aime07}}`
    },
    "h-hmmt15": {
      kind: "practice",
      slug: "2015-hmmt-february-geometry-8",
      answer: "2pi/3+sqrt(3)/4",
      hints: [String.raw`For a center $(t,t^2-\tfrac34)$ only the largest allowed disc matters. What condition on $t$ puts $(X,Y)$ inside it, and when can some $t$ meet it?`],
      solution: String.raw`A disc centered at $(t,t^2-\tfrac34)$ lies below the $x$-axis when $t^2<\tfrac34$ and its radius is at most $\tfrac34-t^2$. Each such disc is inside the largest one, so the union is the union of the discs of radius $\tfrac34-t^2$ ({{ref:fig:hmmt15}}). A point $(X,Y)$ is in that disc when
$$(X-t)^2+\bigl(Y+\tfrac34-t^2\bigr)^2<\bigl(\tfrac34-t^2\bigr)^2,$$
which expands to
$$X^2-2Xt+(1-2Y)t^2+Y^2+\tfrac32Y<0.$$
This needs $Y<0$; write $h=-Y>0$. The left side is a quadratic in $t$ with smallest value at $t=\tfrac{X}{1+2h}$, and the condition becomes
$$\frac{2hX^2}{1+2h}<h\Bigl(\frac32-h\Bigr),$$
that is,
$$X^2<\frac{(\frac32-h)(1+2h)}2.$$
The right side equals $1-(h-\tfrac12)^2$, so the condition is $X^2+(Y+\tfrac12)^2<1$. The best $t$ is allowed, since $t^2<\tfrac{3/2-h}{2(1+2h)}<\tfrac34$.

So the union is the part of the disc with center $(0,-\tfrac12)$ and radius $1$ below the $x$-axis. The $x$-axis is $\tfrac12$ from the center and cuts off a segment of angle $120^\circ$, of area $\tfrac\pi3-\tfrac{\sqrt3}4$. The area is
$$\pi-\Bigl(\frac\pi3-\frac{\sqrt3}4\Bigr)=\frac{2\pi}3+\frac{\sqrt3}4.$$

{{fig:hmmt15}}`
    },
    "h-aime21": {
      kind: "practice",
      slug: "2021-aime-i-15",
      answer: "285",
      hints: [String.raw`Which combination of the two equations is a circle?`, String.raw`For four points, how often must the quartic in $x$ change sign? For small $k$, which sign can $x$ have at a common point?`],
      solution: String.raw`The circle. At a common point, $2(x^2-k-y)+\bigl(2(y-20)^2-k-x\bigr)=0$, which is
$$\Bigl(x-\tfrac14\Bigr)^2+\Bigl(y-\tfrac{41}2\Bigr)^2=\tfrac{325}{16}+\tfrac32k$$
({{ref:fig:aime21}}). The radius is at most $21$ when $\tfrac{325}{16}+\tfrac32k\le441$, that is $k\le280$.

Four points. Substituting $y=x^2-k$, the common points correspond to the real roots of
$$g(x)=2(x^2-k-20)^2-k-x.$$
1. For $k\ge6$: $g$ is positive for large $|x|$ and at $x=0$, and negative at $x=\sqrt{k+20}$. At $x=-\sqrt{k+20}$ it equals $\sqrt{k+20}-k$, which is negative because $k^2>k+20$. Four sign changes give four real roots.
2. For $k=5$: $g(x)=(x+5)\bigl(2(x-5)^2(x+5)-1\bigr)$. The cubic factor is $-1$ at $x=-5$, $49$ at $0$, $-1$ at $5$ and positive for large $x$, so it has three further roots, none equal to $-5$.
3. For $k\le4$: a common point has $x=2(y-20)^2-k\ge-k$. If $x<0$, then $2(y-20)^2<k\le4$, so $y>18$, but also $y=x^2-k\le k^2-k\le12$. So every common point has $x\ge0$, and there $x=\sqrt{y+k}$. The common points then satisfy $\sqrt{y+k}=2(y-20)^2-k$, a concave function against a convex one, which meet at most twice.

So $S=\{5,6,\dots,280\}$, and the answer is $5+280=285$.

{{fig:aime21}}`
    }
  },
  review: { title: "Review Problems", items: ["r-rot", "r-chord", "r-pole", "r-cross", "r-family", "r-hmmt14", "r-ahsme98", "r-ahsme86", "r-ahsme83", "r-amc21", "r-hmmt09", "r-lehigh15"] },
  challenge: { title: "Challenge Problems", items: ["h-bmt13", "h-aime22", "h-aime07", "h-hmmt15", "h-aime21"] },
  marks: { hard: ["p-area", "h-bmt13"], veryHard: ["h-hmmt15", "h-aime21"] }
};
