// Geometry III · curriculum/packets/G3.5.md and tools/curriculum/verify/g3_05.py
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["geometry-3/G3.5"] = {
  title: "Advanced Trigonometric Geometry",
  opening: {
    body: String.raw`Two circles cross at $X$ and $Y$. The first, $\omega_1$, has radius $6$, and a point $P$ on it sees the chord $XY$ at $\angle XPY=30^\circ$. The second, $\omega_2$, has radius $4$. A point $Q$ moves around $\omega_2$, avoiding $X$ and $Y$. What can $\angle XQY$ be?

{{fig:open}}

The two circles share nothing but the chord, and {{ref:fig:open}} does not show how far apart their centers are. Before reading on, make a guess.

{{item:c-open}}

The chord carried the information across. On $\omega_1$ it has length $2\cdot6\sin30^\circ=6$, and on $\omega_2$ the same length must equal $8\sin\angle XQY$. One equation in a sine gave two angles, and both are real.

This chapter is about problems with several unknowns spread over several triangles or circles. Each triangle gives an equation, and the work is to eliminate the unknowns we do not want. Trigonometry makes the elimination mechanical. Its danger is that a sine cannot tell an angle from its supplement, a square root forgets a sign, and an optimum may sit at a triangle that does not exist. So every section asks the same question at the end: which of the values found are actual configurations?

### From Geometry II to Geometry III

Geometry II proved the law of sines with the circumradius, the law of cosines, Ceva's theorem in sine form for cevians inside the triangle, and the shoelace formula (G2.7, G2.8, G2.13). Here the same tools run across several pieces at once. Lengths pass from one circle to another through a shared chord, ratios on a line keep their signs, and the edges of a polygon become vectors with prescribed directions. Chapter G3.6 then counts how many configurations a set of data allows.

### What you need

- The law of sines with circumradius, $a=2R\sin A$, and the law of cosines (G2.7.2–7).
- Ceva's theorem with cevians inside the triangle, in length and sine form, and Menelaus' theorem (G2.7.10, G2.8.3).
- Stewart's theorem and Ptolemy's theorem (G2.5.1, G2.5.5).
- Directed angles and the concyclicity test (G3.1.1), and signed ratios on a line (G3.2.1).
- Sum, difference, double-angle and product-to-sum formulas (A2.16.4–5, A2.17.1–2, A2.17.5).
- Vectors, the determinant $\det(u,v)$ as signed area, and the shoelace formula (G2.13.1–4).`
  },
  sections: {
    "G3.5.1": {
      body: String.raw`A __shared chord__ is a segment that is a chord of two circles at once. Each circle sees it at an inscribed angle, and the law of sines turns each view into a length. So the chord passes a scale from one circle to the next.

:::theorem chord | One chord seen from two circles | shared chord
Let $XY$ be a chord of a circle of radius $R$, and let $P$ be a point of the circle other than $X$ and $Y$. Then $XY=2R\sin\angle XPY$. If $XY$ is also a chord of a circle of radius $R'$ seen from a point $Q$ of that circle at $\angle XQY$, then
$$R\sin\angle XPY=R'\sin\angle XQY.$$
:::

The first statement is the law of sines in triangle $XPY$, whose circumcircle is the given circle (G2.7.2). The second says that both circles give the same length $XY$.

The sine forgets which arc $P$ is on. Points of the major arc see $XY$ at some angle $\alpha$, and points of the minor arc see it at $180^\circ-\alpha$, with the same sine. Whenever we find an angle from its sine, both values must be tested against the rest of the data.

{{item:e-branch}}

{{item:c-branch}}

### Closing a cycle of triangles

Suppose triangles $PA_1A_2$, $PA_2A_3$, $\dots$, $PA_nA_{n+1}$ share the point $P$ and each pair of neighbors shares a side $PA_i$. The law of sines in triangle $PA_iA_{i+1}$ gives
$$\frac{PA_{i+1}}{PA_i}=\frac{\sin\angle PA_iA_{i+1}}{\sin\angle PA_{i+1}A_i}.$$
Multiplying these ratios for $i=1,\dots,n$ gives $PA_{n+1}/PA_1$.

:::theorem cycle | Sines around a common vertex | sine product around a point
If the fan of triangles $PA_iA_{i+1}$ closes up, so that $A_{n+1}=A_1$, then
$$\prod_{i=1}^n\sin\angle PA_iA_{i+1}=\prod_{i=1}^n\sin\angle PA_{i+1}A_i.$$
:::

When $A_{n+1}=A_1$, the product of the ratios is $PA_1/PA_1=1$, and clearing the denominators gives the displayed equation.

The converse is false. The product only says that $PA_{n+1}=PA_1$. For the fan to close, the angles of the triangles at $P$ must also add to $360^\circ$, or to a multiple of $360^\circ$ if the fan winds around more than once ({{ref:fig:fan}}).

{{fig:fan}}

{{item:c-closed}}

The same bookkeeping handles a pair of circles through one point. Each circle's radius is fixed by any one of its chords and the angle that chord subtends, so a relation between angles at the common point becomes a relation between the radii.

{{item:e-aime11}}

{{item:e-aime16}}

### Practice

{{item:p-radii}}

{{item:p-two}}

{{item:p-smt24}}

{{item:p-hmmt26}}`
    },
    "G3.5.2": {
      body: String.raw`Most metric problems give more relations than they need. Picking which relation to use first decides how long the computation is. Three questions sort the tools.

- Which segment or angle appears in two triangles? Write it twice, once from each triangle, and set the two expressions equal.
- Is an angle known exactly, or only through a sine? The law of cosines uses the cosine, which tells an acute angle from an obtuse one. The law of sines does not.
- Is a cevian involved with known pieces on both sides? Stewart's theorem (G2.5.5) gives the cevian from the three sides and the split of the base, and Ptolemy's theorem (G2.5.1) relates the sides and diagonals of a cyclic quadrilateral.

### A shared diagonal

In a quadrilateral the diagonal is the shared segment. Write its square by the law of cosines in each triangle and subtract.

{{item:e-aime03}}

Dividing by $AD-BC$ there was a choice. The data excluded $AD=BC$, and that case would have given no information about $\cos A$. A factor that we cancel is a branch that we have decided not to follow, and the decision should be checked against the hypotheses.

{{item:e-stewart}}

{{item:c-degree}}

### The tangent half-angle substitution

An equation $p\cos A+q\sin A=r$ mixes a sine and a cosine of one angle. Squaring to remove a square root creates extra roots, and taking an arcsine loses the obtuse ones. One substitution avoids both problems.

:::theorem half | The tangent half-angle substitution | tangent half-angle substitution
For $0^\circ<A<180^\circ$ put $t=\tan\tfrac A2$. Then $t>0$, and
$$\sin A=\frac{2t}{1+t^2},\qquad\cos A=\frac{1-t^2}{1+t^2}.$$
Each $t>0$ comes from exactly one angle $A$ with $0^\circ<A<180^\circ$.
:::

With $h=\tfrac A2$, $\sin A=2\sin h\cos h$ and $\cos A=\cos^2h-\sin^2h$ (A2.17.1). Divide each by $1=\cos^2h+\sin^2h$, then divide the top and bottom by $\cos^2h$, which is positive because $0^\circ<h<90^\circ$. That gives the two formulas. As $h$ runs over $(0^\circ,90^\circ)$, $\tan h$ increases through every positive value exactly once.

After the substitution, $p\cos A+q\sin A=r$ becomes
$$(r+p)t^2-2qt+(r-p)=0.$$
Its positive roots are the angles we want, with no extra roots and none lost. Two edge cases are worth knowing. The value $A=180^\circ$ corresponds to no finite $t$, and if $r+p=0$ the quadratic drops to a linear equation because a root has gone to infinity. The sign of $\cos A$ is read off from whether $t<1$ or $t>1$.

{{item:e-half}}

{{item:c-half}}

### Practice

{{item:p-half}}

{{item:p-elim}}

{{item:p-aime18}}

{{item:p-amc13}}`
    },
    "G3.5.3": {
      body: String.raw`Ceva's theorem in Geometry II was stated for cevians inside the triangle (G2.7.10, G2.8.3). Here the feet may lie on the extensions of the sides, and the lines may be parallel. Signs keep track of both.

For a point $D$ on line $BC$ other than $B$ and $C$, the __signed ratio__ $BD/DC$ is positive when $D$ lies between $B$ and $C$ and negative when it lies outside (G3.2.1). If $D=B+k(C-B)$, then $BD/DC=k/(1-k)$. Each real value other than $-1$ comes from exactly one point of the line, and the value $-1$ would need a point at infinity.

For rays from a common point we measure the __turn__ $\angle(u,v)$, the counterclockwise angle from ray $u$ to ray $v$, defined modulo $360^\circ$. Its sine is positive when $v$ lies counterclockwise of $u$ within half a turn and negative otherwise. Recall $\det(u,v)=|u||v|\sin\angle(u,v)$ (G2.13.4).

:::theorem ratio | The directed ratio lemma | directed ratio lemma
Let $A$ be a point not on line $BC$, and let $D\ne B,C$ lie on line $BC$. Then
$$\frac{BD}{DC}=\frac{AB\,\sin\angle(AB,AD)}{AC\,\sin\angle(AD,AC)},$$
where the turns are measured between the rays from $A$ through the named points.
:::

Write $D=B+k(C-B)$ and $w=\det(B-A,C-A)$, which is not $0$ because $A$ is off the line. Then
$$\begin{aligned}\det(B-A,D-A)&=\det\big(B-A,\,k(C-B)\big)\\&=kw,\\ \det(D-A,C-A)&=w+k\det(C-B,C-A)\\&=(1-k)w.\end{aligned}$$
The ratio of the two determinants is $k/(1-k)=BD/DC$. Writing each determinant as $|u||v|\sin\angle(u,v)$ and cancelling $AD$ gives the formula.

{{item:e-ratio}}

For two lines through $A$ that make equal angles with the bisector of $\angle A$, the sines pair off, and the ratio lemma gives a clean product.

{{item:e-aime05}}

### Ceva with signs

:::theorem ceva | Ceva's theorem with signs | Ceva's theorem, signed
Let $D$, $E$, $F$ lie on lines $BC$, $CA$, $AB$, none at a vertex. Then
$$\frac{BD}{DC}\cdot\frac{CE}{EA}\cdot\frac{AF}{FB}=1$$
if and only if the lines $AD$, $BE$, $CF$ pass through one point or are all parallel. In sine form the product is
$$\prod\frac{\sin\angle(AB,AD)}{\sin\angle(AD,AC)}=1,$$
taken over the three vertices in the cyclic order $A\to B\to C\to A$.
:::

Suppose the lines meet at a point $P$ off the side lines. Then $D$ lies on line $AP$, and the ratio lemma at $A$ with the ray toward $P$ in place of the ray toward $D$ reads $BD/DC=\det(B-A,P-A)/\det(P-A,C-A)$. The same holds at $B$ and $C$. In the product, each determinant of the form $\det(X-Y,P-Y)$ is twice the signed area of triangle $YXP$, and the three numerators and three denominators are the signed areas of $PAB$, $PBC$, $PCA$ in some order, so the product is $1$.

Suppose instead that all three lines are parallel to a vector $w$. The ratio lemma with $w$ for the ray $AD$ gives $BD/DC=\det(B-A,w)/\det(w,C-A)$. Put $\alpha=\det(A,w)$, $\beta=\det(B,w)$, $\gamma=\det(C,w)$. Then $\det(B-A,w)=\beta-\alpha$ and $\det(w,C-A)=\alpha-\gamma$, and the product is
$$\frac{\beta-\alpha}{\alpha-\gamma}\cdot\frac{\gamma-\beta}{\beta-\alpha}\cdot\frac{\alpha-\gamma}{\gamma-\beta}=1.$$

For the converse, let the product be $1$. If $AD$ and $BE$ meet at a point $P$, the line $CP$ meets line $AB$ at a point $F'$ with the product equal to $1$ as well, so $AF'/F'B=AF/FB$, and since the signed ratio decides the point, $F'=F$. If $AD$ and $BE$ are parallel, the line through $C$ parallel to them works the same way. The sine form follows from the ratio lemma, because the factors $AB/AC$, $BC/BA$, $CA/CB$ multiply to $1$.

{{item:e-parallel}}

{{item:c-test}}

### Menelaus with signs

:::theorem menelaus | Menelaus' theorem with signs | Menelaus' theorem, signed
Let $D$, $E$, $F$ lie on lines $BC$, $CA$, $AB$, none at a vertex. They are collinear if and only if
$$\frac{BD}{DC}\cdot\frac{CE}{EA}\cdot\frac{AF}{FB}=-1.$$
:::

Suppose $D$, $E$, $F$ lie on a line $\ell$ with direction $v$, and put $f(X)=\det(X-D,v)$, which is zero exactly on $\ell$ and is not zero at $A$, $B$, $C$. On line $BC$, $f$ changes linearly, so from $f(D)=0$ with $D=B+k(C-B)$ we get $k=f(B)/(f(B)-f(C))$ and $BD/DC=-f(B)/f(C)$. The same holds on the other two sides, and the product is
$$\Big(-\frac{f(B)}{f(C)}\Big)\Big(-\frac{f(C)}{f(A)}\Big)\Big(-\frac{f(A)}{f(B)}\Big)=-1.$$
For the converse, the line $DE$ meets line $AB$ at a point $F'$, unless it is parallel to $AB$. In the first case $F'$ gives the same product, so $AF'/F'B=AF/FB$ and $F'=F$. If $DE$ is parallel to $AB$, then $BD/DC=AE/EC$, so the first two factors multiply to $1$, and the product could equal $-1$ only with $AF/FB=-1$, which no point gives.

Combining the theorem with the ratio lemma at each vertex gives a collinearity test that uses only angles at the vertices and the sides: the feet are collinear exactly when the sine product of {{ref:ceva}} equals $-1$.

{{item:e-bisect}}

{{item:c-zero}}

### Practice

{{item:p-ext}}

{{item:p-bis}}

{{item:p-smt20}}

{{item:p-lehigh25}}`
    },
    "G3.5.4": {
      body: String.raw`To optimize over triangles, first describe the triangles that exist. Fix one quantity as the parameter, usually an angle. Then write down the interval of values it can take, and mark which ends of that interval are included.

- The angles must be positive and add to $180^\circ$. A side condition such as $AC\ge2AB$ becomes an inequality between sines.
- An open end often belongs to a degenerate triangle, where an angle becomes $0^\circ$ or $180^\circ$. The quantity may approach a value there without reaching it.
- The unconstrained optimum of a formula may fall outside the interval. Then the best value sits at an end, if that end is included.

A product of sines such as $\sin B\sin C$ is easiest after $\sin B\sin C=\tfrac12\big(\cos(B-C)-\cos(B+C)\big)$ (A2.17.5). When $B+C$ is fixed, it is largest when $B-C$ is as small as the interval allows.

{{item:e-arc}}

{{item:c-attain}}

{{item:e-aime14}}

The answer to a maximum question is the largest value that some triangle attains. If no triangle attains it, there is no maximum, only a supremum, and a contest answer built on that value describes a triangle that does not exist.

### Practice

{{item:p-umd21}}

{{item:p-umd15}}

{{item:p-perim}}

{{item:p-approach}}`
    },
    "G3.5.5": {
      body: String.raw`When triangles are linked in a chain, each one passes a length to the next with a ratio of sines and passes a direction with a turn. A figure closes up only if both the lengths and the directions come back.

### Chords of one circle

On one circle the bookkeeping is simplest. A chord with central angle $\varphi$, measured on the arc that does not contain the rest of the figure, has length $2R\sin\tfrac\varphi2$.

:::theorem cyclic | Adjacent chords of one circle | adjacent chords
Let $A$, $B$, $C$ lie on a circle of radius $R$ in that order, and let the arcs $AB$ and $BC$ not containing the third point have central angles $\varphi_1$ and $\varphi_2$ with $\varphi_1+\varphi_2<360^\circ$. Then
$$\begin{aligned}\angle ABC&=180^\circ-\tfrac12(\varphi_1+\varphi_2),\\ AC&=2R\sin\tfrac12(\varphi_1+\varphi_2).\end{aligned}$$
:::

The inscribed angle $\angle ABC$ subtends the arc $AC$ not containing $B$, whose central angle is $360^\circ-\varphi_1-\varphi_2$, and it is half of that. The chord $AC$ subtends the central angle $\varphi_1+\varphi_2$ on the other side.

So in a cyclic polygon two consecutive sides can be replaced by one diagonal, with the angle between them fixed by the arcs alone. A polygon inscribed with its center inside closes exactly when its central angles add to $360^\circ$, which is the same as $\sum\arcsin\frac{\ell_k}{2R}=180^\circ$ over its sides $\ell_k$.

{{item:e-alt}}

{{item:e-pumac09}}

### Turns along a path

A __path__ $V_0V_1\dots V_n$ takes steps of lengths $\ell_1,\dots,\ell_n$. Write $\theta_k$ for the direction of step $k$, so the step is the vector $\ell_ku(\theta_k)$ with $u(\theta)=(\cos\theta,\sin\theta)$. The __turn__ at $V_k$ is $\tau_k=\theta_{k+1}-\theta_k$.

:::theorem closure | Closing a path | closure of a path
The path ends at
$$\begin{aligned}V_n&=V_0+\sum_{k=1}^n\ell_k\,u(\theta_k),\\ \theta_k&=\theta_1+\tau_1+\dots+\tau_{k-1}.\end{aligned}$$
It closes, $V_n=V_0$, exactly when $\sum\ell_k\cos\theta_k=0$ and $\sum\ell_k\sin\theta_k=0$.
:::

This is the definition of the steps, added up. The point of writing it this way is what it does not say. A closed simple polygon turns through $\pm360^\circ$ in total, but turns adding to $360^\circ$ do not make a path close, and neither do lengths that fit each triangle. The lengths and the directions must both balance.

{{item:c-drift}}

Chapter G3.8 writes $u(\theta_k)$ as a complex number, and then the sum becomes a polynomial in one root of unity.

### Practice

{{item:p-chord}}

{{item:p-turns}}

{{item:p-cmimc21}}`
    },
    "G3.5.6": {
      body: String.raw`A polygon is __equiangular__ when its interior angles are all equal and __equilateral__ when its sides are. Problems about polygons with prescribed directions are easiest when the edges themselves are the unknowns.

:::theorem edges | Edges with prescribed directions | edge vectors of a polygon
Let a polygon $V_0V_1\dots V_{n-1}$ have edge vectors $e_i=V_i-V_{i-1}$, with $V_n=V_0$, and write $e_i=s_iu_i$ with $u_i$ a unit vector. Then
$$\sum_{i=1}^ne_i=0,\qquad 2[V_0V_1\dots V_{n-1}]=\sum_{1\le i<j\le n}\det(e_i,e_j),$$
where the area is signed, positive when the vertices run counterclockwise.
:::

The first equation is {{ref:closure}}. For the second, translate so that $V_0$ is the origin. Then $V_k=e_1+\dots+e_k$, and the shoelace formula (G2.13.4) gives
$$\begin{aligned}2[V_0\dots V_{n-1}]&=\sum_{k=1}^{n-1}\det(V_{k},V_{k+1})\\&=\sum_{k=1}^{n-1}\det(V_k,e_{k+1})\\&=\sum_{k=1}^{n-1}\sum_{i\le k}\det(e_i,e_{k+1}),\end{aligned}$$
which is the sum over pairs $i<j$. The terms with $V_0=0$ vanish.

With the directions $u_i$ known, $\sum s_iu_i=0$ is two linear equations in the lengths. Two unknown lengths are then found from the others, by components or by the law of sines in a triangle formed by extending sides. The area formula then needs no coordinates at all.

{{item:e-house}}

{{item:c-sign}}

### Equiangular hexagons

In an equiangular hexagon each interior angle is $120^\circ$, so the directions turn by $60^\circ$ at each vertex. With sides $a_1,\dots,a_6$ in order, the closure equations say $a_1-a_4=a_5-a_2=a_3-a_6$, because opposite edges point in opposite directions. Extending $BC$, $DE$, $FA$ gives an equilateral triangle of side $a_1+a_2+a_3$ with three equilateral corners of sides $a_1$, $a_3$, $a_5$ cut off, so
$$[ABCDEF]=\tfrac{\sqrt3}4\big((a_1+a_2+a_3)^2-a_1^2-a_3^2-a_5^2\big).$$
The same six lengths can close up in different orders and give different areas.

{{item:e-hmmt22}}

{{item:c-order}}

### Practice

{{item:p-equi}}

{{item:p-amc21}}

{{item:p-amc18}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

- A shared chord passes a scale between circles: $R\sin\angle XPY=R'\sin\angle XQY$ ({{ref:chord}}). Around a common vertex the sines multiply to the same product both ways, which is necessary for a fan to close but not sufficient ({{ref:cycle}}).
- The tangent half-angle substitution turns $p\cos A+q\sin A=r$ into a quadratic with exactly the right roots ({{ref:half}}).
- The directed ratio lemma gives signed ratios on a line from turns at a vertex ({{ref:ratio}}). With signs, a product of $+1$ means concurrent or parallel ({{ref:ceva}}) and a product of $-1$ means collinear ({{ref:menelaus}}).
- Optimizing over triangles starts with the interval of feasible parameters, its included ends and its degenerate limits.
- Linked triangles close when both lengths and directions balance ({{ref:cyclic}}, {{ref:closure}}), and a polygon with known directions has area $\tfrac12\sum_{i<j}\det(e_i,e_j)$ ({{ref:edges}}).

### Signals to look for

- Two circles through the same two points, or several triangles in one circle: write each chord as $2R\sin$ of an angle.
- An angle found from its sine: test the supplement.
- A sine and a cosine of the same angle in one equation: substitute $t=\tan\tfrac A2$.
- Cevians whose feet may lie outside the sides, or a collinearity to prove: signed ratios and the ratio lemma.
- A maximum or minimum over triangles: the feasible interval first, then the formula.
- A polygon described by angles and some sides: edge vectors with known directions.

### Where this goes next

Chapter G3.6 turns to coordinates, loci and conics, and asks how many actual configurations an eliminated equation describes, the question this chapter met each time it tested a supplement or a second branch. Chapter G3.8 writes the directions $u(\theta)$ as complex numbers, which turns closure equations into polynomial identities and makes regular and equiangular polygons a matter of roots of unity.

### Reference cards

- [[law-of-sines]] The law of sines with the circumradius.
- [[half-angle-tangent-identity]] Sine and cosine in terms of $\tan\tfrac A2$.
- [[stewarts-theorem]] Stewart's theorem for a cevian.
- [[ratio-lemma]] The ratio lemma for a cevian.
- [[trig-ceva]] Ceva's theorem in sine form.
- [[menelaus-theorem]] Menelaus' theorem.
- [[brocard-angle]] The Brocard angle and $\cot\omega=\cot A+\cot B+\cot C$.
- [[equiangular-hexagon-area]] Area of an equiangular hexagon.
- [[closing-polygon-vectors]] Closing a polygon with edge vectors.`
  },
  items: {
    "c-open": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`As $Q$ moves around $\omega_2$, what values can $\angle XQY$ take?`,
      choices: [String.raw`One value, because $\omega_2$ is a fixed circle.`, String.raw`Every value between $0^\circ$ and $180^\circ$.`, String.raw`Two values, which add to $180^\circ$.`, String.raw`It cannot be found without the distance between the centers.`],
      solution: String.raw`Two values that add to $180^\circ$. From $\omega_1$, $XY=2\cdot6\sin30^\circ=6$. From $\omega_2$, $XY=2\cdot4\sin\angle XQY$, so $\sin\angle XQY=\tfrac34$. Points of one arc of $\omega_2$ all see $XY$ at the same angle, about $48.6^\circ$, and points of the other arc see it at the supplement, about $131.4^\circ$. In {{ref:fig:open}} these are $Q$ and $R$. The distance between the centers is never needed.`
    },
    "e-branch": {
      kind: "example",
      title: String.raw`Two triangles from one circumradius`,
      problem: String.raw`A triangle $ABC$ has circumradius $5$, $BC=8$ and $CA=6$. Find every possible value of its area.`,
      solution: String.raw`By {{ref:chord}}, $\sin A=\tfrac{8}{10}=\tfrac45$ and $\sin B=\tfrac6{10}=\tfrac35$. Since $BC>CA$, the angle $A$ is larger than $B$, so $B$ is acute and $\cos B=\tfrac45$. The angle $A$ may be acute or obtuse, so $\cos A=\pm\tfrac35$.

Then $\sin C=\sin(A+B)=\sin A\cos B+\cos A\sin B=\tfrac{16}{25}\pm\tfrac9{25}$, which is $1$ or $\tfrac7{25}$. In both cases $A+B<180^\circ$, since $\cos A=-\tfrac35$ gives $A\approx126.9^\circ$ and $B\approx36.9^\circ$. The area $\tfrac12\cdot8\cdot6\sin C$ is
$$24\qquad\text{or}\qquad\tfrac{168}{25}.$$
Both triangles appear in {{ref:fig:branch}}: $A$ on the major arc gives the right angle at $C$, and the second point $D$ at distance $6$ from $C$ gives the obtuse angle at $D$.

{{fig:branch}}`
    },
    "c-branch": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`In the triangles with circumradius $5$, $BC=8$ and $CA=6$, which angle can be obtuse?`,
      choices: [String.raw`$\angle B$`, String.raw`$\angle A$`, String.raw`$\angle C$`, String.raw`None of them`],
      solution: String.raw`Only $\angle A$. The angle $B$ is opposite the shorter of the two given sides, so it is acute. The angle $C$ is $90^\circ$ in one triangle and about $16.3^\circ$ in the other. The angle $A$ is about $53.1^\circ$ in one triangle and about $126.9^\circ$ in the other.`
    },
    "c-closed": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`Three isosceles triangles $PA_1A_2$, $PA_2A_3$, $PA_3A_4$ have $PA_1=PA_2=PA_3=PA_4$ and base angles $40^\circ$, and they are placed side by side around $P$ without overlapping. Is $A_4=A_1$?`,
      choices: [String.raw`Yes, because the sine products of {{ref:cycle}} agree.`, String.raw`No, because the angles at $P$ add to $300^\circ$.`, String.raw`Yes, because all the lengths $PA_i$ are equal.`, String.raw`Only if $PA_1=3$.`],
      solution: String.raw`No. Each triangle has angle $180^\circ-2\cdot40^\circ=100^\circ$ at $P$, so the three together cover $300^\circ$ and leave a gap of $60^\circ$ between $PA_4$ and $PA_1$. The sine products agree and the lengths match, but those conditions are only necessary.`
    },
    "e-aime11": {
      kind: "example",
      slug: "2011-aime-ii-13",
      title: String.raw`Equal radii from a shared angle`,
      solution: String.raw`Put $A=(0,0)$, $B=(12,0)$, $C=(12,12)$, $D=(0,12)$ and $P=(p,p)$ with $p>6$. The point $D$ is the reflection of $B$ in line $AC$, so $\angle CPD=\angle CPB=180^\circ-\angle APB$. By {{ref:chord}},
$$12=2R_1\sin\angle APB=2R_2\sin\angle CPD,$$
and the two sines are equal, so $R_1=R_2=R$.

Both centers lie on the line $x=6$, the common perpendicular bisector of $AB$ and $CD$. Triangle $O_1PO_2$ is isosceles with apex $120^\circ$, so the foot of the perpendicular from $P$ to $x=6$ is the midpoint of $O_1O_2$, at height $p$, and
$$p-6=R\cos60^\circ=\tfrac R2,\qquad\tfrac12O_1O_2=R\sin60^\circ.$$
With $q=p-6$ we get $R=2q$ and $O_1=(6,\,p-\sqrt3q)$. Since $O_1A=R$,
$$4q^2=36+(q+6-\sqrt3q)^2.$$
Expanding gives $2\sqrt3q^2+12(\sqrt3-1)q-72=0$, that is $q^2+(6-2\sqrt3)q-12\sqrt3=0$, which factors as $(q+6)(q-2\sqrt3)=0$. So $q=2\sqrt3$ and $AP=\sqrt2\,(6+2\sqrt3)=\sqrt{72}+\sqrt{24}$ ({{ref:fig:aime11}}). The answer is $72+24=\boxed{96}$.

{{fig:aime11}}`
    },
    "e-aime16": {
      kind: "example",
      slug: "2016-aime-ii-10",
      title: String.raw`Chords from one point of the circle`,
      solution: String.raw`Every chord in the problem is seen from $C$, so by {{ref:chord}} each chord is $2R$ times the sine of its angle at $C$. In particular $\sin\angle ACP=\tfrac{AS}{2R}$, $\sin\angle QCB=\tfrac{BT}{2R}$, $\sin\angle PCQ=\tfrac{ST}{2R}$ and $\sin\angle ACB=\tfrac{AB}{2R}$.

Triangles with apex $C$ and bases on line $AB$ have areas in the ratio of their bases. Writing each area as $\tfrac12$ times two sides times a sine,
$$\begin{aligned}\frac{AP}{PQ}&=\frac{CA\sin\angle ACP}{CQ\sin\angle PCQ}=\frac{CA\cdot AS}{CQ\cdot ST},\\ \frac{QB}{PQ}&=\frac{CB\sin\angle QCB}{CP\sin\angle PCQ}=\frac{CB\cdot BT}{CP\cdot ST},\\ \frac{AB}{PQ}&=\frac{CA\cdot CB\sin\angle ACB}{CP\cdot CQ\sin\angle PCQ}=\frac{CA\cdot CB\cdot AB}{CP\cdot CQ\cdot ST}.\end{aligned}$$
The third line gives $\frac{CA\cdot CB}{CP\cdot CQ}=\frac{ST}{PQ}$. Multiplying the first two lines and substituting,
$$\frac{AP\cdot QB}{PQ^2}=\frac{ST}{PQ}\cdot\frac{AS\cdot BT}{ST^2},$$
so
$$ST=\frac{AS\cdot BT\cdot PQ}{AP\cdot QB}=\frac{7\cdot5\cdot3}{4\cdot6}=\frac{35}8.$$
The configuration exists: a circle of radius about $6.92$ fits all the data ({{ref:fig:aime16}}). The answer is $35+8=\boxed{43}$.

{{fig:aime16}}`
    },
    "p-radii": {
      kind: "practice",
      answer: "3sqrt(2)",
      problem: String.raw`Circles $\omega_1$ and $\omega_2$ share the chord $XY$, and circles $\omega_2$ and $\omega_3$ share the chord $ZW$ ({{ref:fig:radii}}). The circle $\omega_1$ has radius $6$, and a point of $\omega_1$ sees $XY$ at $30^\circ$. A point of $\omega_2$ sees $XY$ at $45^\circ$ and sees $ZW$ at $60^\circ$. A point of $\omega_3$ sees $ZW$ at $120^\circ$. Find the radius of $\omega_3$.

{{fig:radii}}`,
      solution: String.raw`By {{ref:chord}} along the chain, $6\sin30^\circ=R_2\sin45^\circ$, so $R_2=3\sqrt2$. Then $R_2\sin60^\circ=R_3\sin120^\circ$, and since $\sin120^\circ=\sin60^\circ$, $R_3=R_2=3\sqrt2$. The angles $60^\circ$ and $120^\circ$ are supplementary, so $ZW$ is seen from opposite arcs of circles of the same size: $\omega_3$ is the reflection of $\omega_2$ in $ZW$.`
    },
    "p-two": {
      kind: "practice",
      answer: "34560/169",
      problem: String.raw`Find the sum of the areas of all triangles $ABC$, up to congruence, with circumradius $13$, $BC=24$ and $CA=10$.`,
      hints: [String.raw`Find $\sin A$ and $\sin B$. Which of the two angles can be obtuse?`],
      solution: String.raw`By {{ref:chord}}, $\sin A=\tfrac{24}{26}=\tfrac{12}{13}$ and $\sin B=\tfrac{10}{26}=\tfrac5{13}$. Since $BC>CA$, $B$ is acute, $\cos B=\tfrac{12}{13}$, and $\cos A=\pm\tfrac5{13}$. Then $\sin C=\tfrac{144}{169}\pm\tfrac{25}{169}$, which is $1$ or $\tfrac{119}{169}$, and both triangles exist ({{ref:fig:two13}}). The areas $120\sin C$ are $120$ and $\tfrac{14280}{169}$, with sum $\tfrac{34560}{169}$.

{{fig:two13}}`
    },
    "p-smt24": {
      kind: "practice",
      slug: "2024-smt-geometry-4",
      answer: "4sqrt(3)",
      hints: [String.raw`Find $\angle AOB'$ from the two right angles and the $60^\circ$ angles of the equilateral triangles.`],
      solution: String.raw`Let $s$ be the side of $OAB$. Going counterclockwise from $OA$, the ray $OA'$ is at $90^\circ$ and $OB'$ is $60^\circ$ further, at $150^\circ$, which is obtuse as required ({{ref:fig:smt24}}). So $\angle AOB'=150^\circ$, and by {{ref:chord}} in triangle $OAB'$,
$$AB'=2\sqrt{61}\sin150^\circ=\sqrt{61}.$$
The law of cosines gives $61=s^2+1-2s\cos150^\circ=s^2+\sqrt3s+1$, so $s^2+\sqrt3s-60=0$ and $s=4\sqrt3$. The other arrangement puts $OB'$ at $30^\circ$, where $\angle AOB'$ is acute.

{{fig:smt24}}`
    },
    "p-hmmt26": {
      kind: "practice",
      slug: "2026-hmmt-february-geometry-6",
      answer: "sqrt(17)-1",
      hints: [String.raw`Show that $\angle PMQ=180^\circ-\angle A$. What does that say about $A$, $P$, $M$, $Q$?`, String.raw`Use the law of sines in triangles $BPM$ and $CQM$ to compare $BP$ and $CQ$.`],
      solution: String.raw`Write $\alpha=\angle BAC$. The angles at $M$ along $BC$ add to $180^\circ$, so $\angle PMQ=180^\circ-\alpha$, and $APMQ$ is cyclic.

In triangles $BPM$ and $CQM$ the law of sines gives
$$\frac{BP}{\sin\tfrac\alpha2}=\frac{BM}{\sin\angle BPM},\qquad\frac{CQ}{\sin\tfrac\alpha2}=\frac{CM}{\sin\angle CQM}.$$
Since $APMQ$ is cyclic, $\angle APM+\angle AQM=180^\circ$, so $\angle BPM+\angle CQM=180^\circ$ and the two sines are equal. With $BM=CM$ this gives $BP=CQ=x$.

Let the circle meet $BC$ again at $X$ ({{ref:fig:hmmt26}}). The power of $B$ and of $C$ gives $BP\cdot BA=BM\cdot BX$ and $CQ\cdot CA=CM\cdot CX$. Adding, with $BM=CM=4$ and $BX+XC=8$,
$$x(1+x)+x(3+x)=32,$$
so $x^2+2x-16=0$ and $BP=\sqrt{17}-1$.

{{fig:hmmt26}}`
    },
    "e-aime03": {
      kind: "example",
      slug: "2003-aime-i-12",
      title: String.raw`The diagonal written twice`,
      solution: String.raw`Write $BD^2$ by the law of cosines in triangles $ABD$ and $CDB$, which have the equal angles at $A$ and $C$ ({{ref:fig:aime03}}):
$$\begin{aligned}&180^2+AD^2-360\,AD\cos A\\&\quad=180^2+BC^2-360\,BC\cos A.\end{aligned}$$
So $AD^2-BC^2=360\cos A\,(AD-BC)$. Since $AD\ne BC$, divide by $AD-BC$ to get $AD+BC=360\cos A$. The perimeter gives $AD+BC=640-360=280$, so $\cos A=\tfrac{280}{360}=\tfrac79$ and $\lfloor1000\cos A\rfloor=\boxed{777}$.

{{fig:aime03}}`
    },
    "e-stewart": {
      kind: "example",
      title: String.raw`A cevian with a known angle`,
      problem: String.raw`In triangle $ABC$, the point $D$ lies on $BC$ with $BD=3$ and $DC=5$. Also $AB=7$ and $\angle ADB=60^\circ$ ({{ref:fig:stewart}}). Find $AC$.

{{fig:stewart}}`,
      solution: String.raw`The angle at $D$ is known in both triangles, $60^\circ$ in $ABD$ and $120^\circ$ in $ADC$, so the law of cosines is the tool that uses only known pieces. In $ABD$,
$$49=AD^2+9-3AD,$$
so $AD^2-3AD-40=0$ and $AD=8$. In $ADC$,
$$AC^2=64+25+40=129,$$
so $AC=\sqrt{129}$.

Stewart's theorem checks the result: $AB^2\cdot DC+AC^2\cdot BD=245+387=632$ and $BC(AD^2+BD\cdot DC)=8\cdot79=632$. Stewart alone would have needed $AD$ and $AC$ together, so it was the wrong first tool here.`
    },
    "c-degree": {
      kind: "checkpoint",
      answer: "A",
      q: String.raw`An equation $p\cos A+q\sin A=r$, with $p$, $q$, $r$ given, describes the angle $A$ of a triangle. At most how many values of $A$ can it have?`,
      choices: [String.raw`Two`, String.raw`One`, String.raw`Four`, String.raw`Infinitely many`],
      solution: String.raw`Two. With $t=\tan\tfrac A2$ the equation becomes the quadratic $(r+p)t^2-2qt+(r-p)=0$ of {{ref:half}}, and each positive root gives one angle. The exception $p=q=r=0$ says nothing at all.`
    },
    "e-half": {
      kind: "example",
      title: String.raw`A sine and a cosine in one equation`,
      problem: String.raw`A triangle $ABC$ has $AB=2$, $AC=6$ and $BC^2=\tfrac{20}3[ABC]$. Find every possible value of $\tan\tfrac A2$.`,
      solution: String.raw`The law of cosines gives $BC^2=40-24\cos A$, and $[ABC]=\tfrac12\cdot2\cdot6\sin A=6\sin A$. So
$$40-24\cos A=40\sin A.$$
With $t=\tan\tfrac A2$ and {{ref:half}}, multiply by $1+t^2$:
$$40(1+t^2)-24(1-t^2)=80t,$$
that is $64t^2-80t+16=0$, or $4t^2-5t+1=0$. The roots are $t=\tfrac14$ and $t=1$. Both are positive, so both give triangles: $t=1$ is the right angle at $A$, and $t=\tfrac14$ gives $\cos A=\tfrac{15}{17}$ ({{ref:fig:half}}).

{{fig:half}}

Squaring $40-24\cos A=40\sin A$ to remove the sine would have produced a quartic in $\cos A$ with extra roots to discard.`
    },
    "c-half": {
      kind: "checkpoint",
      answer: "D",
      q: String.raw`Why does $t=\tan\tfrac A2$ find every triangle, with no extra roots, while solving for $\sin A$ first might lose one?`,
      choices: [String.raw`Because $\tan$ has period $180^\circ$.`, String.raw`Because $t$ is always rational.`, String.raw`Because it turns every equation into a linear one.`, String.raw`Because each angle $0^\circ<A<180^\circ$ has exactly one $t>0$, and each $t>0$ has exactly one angle.`],
      solution: String.raw`Choice D. The correspondence between $A$ and $t$ is one-to-one on the whole range of triangle angles, so a root in $t$ is an angle and nothing else ({{ref:half}}). A value of $\sin A$ matches two angles, $A$ and $180^\circ-A$.`
    },
    "p-half": {
      kind: "practice",
      answer: "9/25",
      problem: String.raw`A triangle $ABC$ has $AB=1$, $AC=4$ and $BC^2=\tfrac{25}2[ABC]$. Find the product of all possible values of $\tan\tfrac A2$.`,
      hints: [String.raw`Write $BC^2$ by the law of cosines and $[ABC]$ with $\sin A$, then substitute $t=\tan\tfrac A2$.`],
      solution: String.raw`Here $BC^2=17-8\cos A$ and $[ABC]=2\sin A$, so $17-8\cos A=25\sin A$. By {{ref:half}},
$$17(1+t^2)-8(1-t^2)=50t,$$
that is $25t^2-50t+9=0$. The roots are $\tfrac15$ and $\tfrac95$, both positive, so both triangles exist, and the product is $\tfrac9{25}$.`
    },
    "p-elim": {
      kind: "practice",
      answer: "5",
      problem: String.raw`In quadrilateral $ABCD$, $AB=5$, $BC=8$, $CD=3$, $\angle B=60^\circ$ and $\angle D=120^\circ$ ({{ref:fig:elim}}). Find $DA$.

{{fig:elim}}`,
      solution: String.raw`The diagonal $AC$ is shared. In triangle $ABC$, $AC^2=25+64-40=49$, so $AC=7$. In triangle $CDA$, $49=9+DA^2+3DA$, so $DA^2+3DA-40=0$ and $DA=5$.`
    },
    "p-aime18": {
      kind: "practice",
      slug: "2018-aime-i-4",
      answer: "289",
      solution: String.raw`The law of cosines in $ABC$ gives $\cos A=\tfrac{100+100-144}{200}=\tfrac7{25}$. Let $AD=DE=EC=x$, so $AE=10-x$ ({{ref:fig:aime18}}). In triangle $ADE$,
$$x^2=x^2+(10-x)^2-2x(10-x)\cdot\tfrac7{25}.$$
Cancel $x^2$ and the factor $10-x$, which is not zero because $E$ is strictly between $A$ and $C$: $10-x=\tfrac{14}{25}x$, so $x=\tfrac{250}{39}$. The answer is $250+39=289$.

{{fig:aime18}}`
    },
    "p-amc13": {
      kind: "practice",
      slug: "2013-amc-12a-12",
      answer: "A",
      solution: String.raw`Angles in arithmetic progression have middle angle $60^\circ$. Place the $60^\circ$ angle opposite each side in turn and use the law of cosines.

- Opposite $x$: $x^2=16+25-20=21$, so $x=\sqrt{21}$.
- Opposite $5$: $25=16+x^2-4x$, so $x=2+\sqrt{13}$.
- Opposite $4$: $16=25+x^2-5x$ has discriminant $25-36<0$, so no triangle.

The sum is $2+\sqrt{13}+\sqrt{21}$, and $a+b+c=36$, choice A. The two triangles appear in {{ref:fig:amc13}}.

{{fig:amc13}}`
    },
    "e-ratio": {
      kind: "example",
      title: String.raw`A foot outside the side`,
      problem: String.raw`Let $A=(0,0)$, $B=(4,0)$, $C=(0,3)$ and $D=(-4,6)$, a point of line $BC$ ({{ref:fig:ratio}}). Find the signed ratio $BD/DC$ directly and from {{ref:ratio}}.

{{fig:ratio}}`,
      solution: String.raw`Directly, $D-B=(-8,6)=2(C-B)$, so $k=2$ and $BD/DC=\tfrac{2}{1-2}=-2$. The sign says $D$ lies outside segment $BC$, beyond $C$.

By the lemma, $AB=4$, $AC=3$, and the rays from $A$ point at $0^\circ$ for $B$, $90^\circ$ for $C$ and about $123.7^\circ$ for $D$, where $\tan$ of the angle is $-\tfrac32$. So $\sin\angle(AB,AD)=\tfrac{6}{\sqrt{52}}$, and the turn from $AD$ to $AC$ is negative with $\sin\angle(AD,AC)=-\tfrac{4}{\sqrt{52}}$. Then
$$\frac{BD}{DC}=\frac{4\cdot6}{3\cdot(-4)}=-2.$$
The negative sine is what records that $D$ is outside.`
    },
    "e-aime05": {
      kind: "example",
      slug: "2005-aime-ii-14",
      title: String.raw`Two cevians making equal angles`,
      solution: String.raw`Write $\theta=\angle BAE=\angle CAD$, so $\angle EAC=\angle BAD=A-\theta$ ({{ref:fig:aime05}}). The ratio lemma for $D$ and for $E$ gives
$$\frac{BD}{DC}=\frac{13\sin(A-\theta)}{14\sin\theta},\qquad\frac{BE}{EC}=\frac{13\sin\theta}{14\sin(A-\theta)}.$$
Multiplying, the sines cancel: $\frac{BE}{EC}\cdot\frac{BD}{DC}=\big(\tfrac{13}{14}\big)^2$. With $BD=9$ and $DC=6$,
$$\frac{BE}{EC}=\frac{169}{196}\cdot\frac69=\frac{169}{294},$$
so $BE=15\cdot\tfrac{169}{463}=\tfrac{2535}{463}$. Since $463$ is prime and does not divide $2535=3\cdot5\cdot13^2$, the fraction is in lowest terms and $q=\boxed{463}$.

{{fig:aime05}}`
    },
    "e-parallel": {
      kind: "example",
      title: String.raw`A product of $1$ without a common point`,
      problem: String.raw`Let $A=(0,0)$, $B=(4,0)$, $C=(0,4)$. Draw the lines through $A$, $B$, $C$ with slope $1$, meeting lines $BC$, $CA$, $AB$ at $D$, $E$, $F$. Compute the product of {{ref:ceva}}.`,
      solution: String.raw`The line through $A$ meets $BC$ at $D=(2,2)$, the midpoint, so $BD/DC=1$. The line through $B$ is $y=x-4$, meeting line $CA$ (the $y$-axis) at $E=(0,-4)$. Then $E=C+2(A-C)$, so $CE/EA=\tfrac2{1-2}=-2$. The line through $C$ is $y=x+4$, meeting line $AB$ at $F=(-4,0)$. Then $F=A-(B-A)$, so $AF/FB=\tfrac{-1}{2}$. The product is
$$1\cdot(-2)\cdot\big(-\tfrac12\big)=1,$$
and the three lines are parallel ({{ref:fig:parallel}}). A product of $1$ does not promise a common point.

{{fig:parallel}}`
    },
    "c-test": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`Points $D$, $E$, $F$ on lines $BC$, $CA$, $AB$ give $\frac{BD}{DC}\cdot\frac{CE}{EA}\cdot\frac{AF}{FB}=1$. What follows?`,
      choices: [String.raw`$AD$, $BE$, $CF$ pass through one point.`, String.raw`$AD$, $BE$, $CF$ pass through one point or are all parallel.`, String.raw`$D$, $E$, $F$ are collinear.`, String.raw`Nothing, unless the feet are inside the sides.`],
      solution: String.raw`Choice B, by {{ref:ceva}}. The example with three lines of slope $1$ shows that the parallel case really occurs. Collinearity of the feet goes with the product $-1$ instead.`
    },
    "e-bisect": {
      kind: "example",
      title: String.raw`Bisector feet on one line`,
      problem: String.raw`In a triangle with $AB=c$, $BC=a$, $CA=b$, all different, let the bisector of the exterior angle at $A$ meet line $BC$ at $D$, and let the interior bisectors from $B$ and $C$ meet $CA$ and $AB$ at $E$ and $F$. Show that $D$, $E$, $F$ are collinear.`,
      solution: String.raw`The interior bisectors divide the opposite sides in the ratio of the adjacent sides (G2.7), so
$$\frac{CE}{EA}=\frac{BC}{BA}=\frac ac,\qquad\frac{AF}{FB}=\frac{CA}{CB}=\frac ba.$$
For the exterior bisector at $A$, the turns from $AB$ to $AD$ and from $AD$ to $AC$ differ by $180^\circ$, so their sines have equal size and opposite signs, and {{ref:ratio}} gives $\frac{BD}{DC}=-\frac cb$. The product is
$$-\frac cb\cdot\frac ac\cdot\frac ba=-1,$$
so by {{ref:menelaus}} the three feet are collinear ({{ref:fig:bisect}}). With all three bisectors exterior, each ratio changes sign and the product is $-1$ again, so the three exterior bisector feet are collinear too. The condition that the sides differ keeps $D$ from running off to infinity, since $b=c$ makes the exterior bisector parallel to $BC$.

{{fig:bisect}}`
    },
    "c-zero": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`In the sine form of {{ref:ceva}}, one of the six sines is $0$. What does that mean?`,
      choices: [String.raw`The three lines are parallel.`, String.raw`The triangle is degenerate.`, String.raw`One of the lines runs along a side, so its foot is a vertex and the theorem does not apply.`, String.raw`The feet are collinear.`],
      solution: String.raw`Choice C. A turn of $0^\circ$ or $180^\circ$ between, say, $AB$ and $AD$ puts $D$ on line $AB$ as well as on line $BC$, so $D=B$. The signed ratio $BD/DC$ is then $0$ and the theorem's hypothesis fails. Such a case is handled directly.`
    },
    "p-ext": {
      kind: "practice",
      answer: "-3/4",
      problem: String.raw`In triangle $ABC$, $AB=6$, $AC=4$ and $\angle BAC=60^\circ$, with $C$ counterclockwise from $B$ as seen from $A$. The ray from $A$ obtained by turning ray $AB$ counterclockwise by $150^\circ$ meets line $BC$ at $D$. Find the signed ratio $BD/DC$.`,
      hints: [String.raw`Find the turn from $AD$ to $AC$. Its sine is negative.`],
      solution: String.raw`The turn from $AB$ to $AD$ is $150^\circ$, and the turn from $AD$ to $AC$ is $60^\circ-150^\circ=-90^\circ$. By {{ref:ratio}},
$$\frac{BD}{DC}=\frac{6\sin150^\circ}{4\sin(-90^\circ)}=\frac{3}{-4}=-\frac34.$$
The point $D$ lies outside segment $BC$ on the side of $B$, as in {{ref:fig:ext}}.

{{fig:ext}}`
    },
    "p-bis": {
      kind: "practice",
      answer: "10",
      problem: String.raw`Triangle $ABC$ has $AB=4$, $BC=5$ and $CA=6$. The bisector of the exterior angle at $A$ meets line $BC$ at $D$. Find $BD$.`,
      solution: String.raw`As in the bisector example, $BD/DC=-\tfrac{AB}{AC}=-\tfrac23$. With $D=B+k(C-B)$, $\tfrac k{1-k}=-\tfrac23$ gives $k=-2$. So $D$ is beyond $B$ and $BD=2\cdot BC=10$ ({{ref:fig:bis}}).

{{fig:bis}}`
    },
    "p-smt20": {
      kind: "practice",
      slug: "2020-smt-geometry-7",
      answer: "20sqrt(14)/9",
      hints: [String.raw`Write $CE$ and $EA$ in terms of $\cos C$, and use the angle bisector ratio for $F$.`],
      solution: String.raw`Ceva's theorem with $BD/DC=1$, $AF/FB=CA/CB=\tfrac54$ and $CE=4\cos C$, $EA=5-4\cos C$ (the triangle is acute, so $E$ is inside $CA$) gives
$$1\cdot\frac{4\cos C}{5-4\cos C}\cdot\frac54=1.$$
So $5\cos C=5-4\cos C$ and $\cos C=\tfrac59$. Then $\sin C=\tfrac{\sqrt{56}}9=\tfrac{2\sqrt{14}}9$ and the area is $\tfrac12\cdot4\cdot5\cdot\tfrac{2\sqrt{14}}9=\tfrac{20\sqrt{14}}9$ ({{ref:fig:smt20}}).

{{fig:smt20}}`
    },
    "p-lehigh25": {
      kind: "practice",
      slug: "2025-lehigh-math-contest-21",
      answer: "12sqrt(6)/55",
      hints: [String.raw`In triangles $PAB$ and $PBC$, find $\angle APB$ and $\angle BPC$, then write $PB$ by the law of sines in each.`, String.raw`Aim for $\cot\alpha=\cot A+\cot B+\cot C$.`],
      solution: String.raw`In triangle $PAB$ the angles at $A$ and $B$ are $\alpha$ and $B-\alpha$, so $\angle APB=180^\circ-B$. In triangle $PBC$ the angles at $B$ and $C$ are $\alpha$ and $C-\alpha$, so $\angle BPC=180^\circ-C$. The law of sines in each gives
$$PB=\frac{c\sin\alpha}{\sin B}=\frac{a\sin(C-\alpha)}{\sin C}.$$
With $a=2R\sin A$ and $c=2R\sin C$,
$$\sin\alpha\sin^2C=\sin A\sin B\,(\sin C\cos\alpha-\cos C\sin\alpha).$$
Divide by $\sin\alpha\sin A\sin B\sin C$:
$$\frac{\sin C}{\sin A\sin B}=\cot\alpha-\cot C.$$
Since $\sin C=\sin(A+B)$, the left side is $\cot A+\cot B$, so $\cot\alpha=\cot A+\cot B+\cot C$ ({{ref:fig:lehigh}}).

For a triangle with area $K$, $\cot A=\tfrac{b^2+c^2-a^2}{4K}$, so $\cot\alpha=\tfrac{a^2+b^2+c^2}{4K}$. Here $K=\sqrt{9\cdot4\cdot3\cdot2}=6\sqrt6$ and $a^2+b^2+c^2=110$, so
$$\tan\alpha=\frac{24\sqrt6}{110}=\frac{12\sqrt6}{55}.$$
The point exists: $\alpha\approx28.1^\circ$ is smaller than every angle of the triangle, and {{ref:ceva}} in sine form, $\sin^3\alpha=\sin(A-\alpha)\sin(B-\alpha)\sin(C-\alpha)$, holds.

{{fig:lehigh}}`
    },
    "e-arc": {
      kind: "example",
      title: String.raw`A side condition cuts the interval`,
      problem: String.raw`A triangle $ABC$ has $BC=6$, circumradius $2\sqrt3$ and $AC\ge2AB$. Find its largest possible area.`,
      solution: String.raw`By {{ref:chord}}, $\sin A=\tfrac{6}{4\sqrt3}=\tfrac{\sqrt3}2$, so $A=60^\circ$ or $A=120^\circ$. The area is $2R^2\sin A\sin B\sin C=24\sin A\sin B\sin C$. The condition $AC\ge2AB$ says $\sin B\ge2\sin C$.

__Case $A=60^\circ$.__ Then $B=120^\circ-C$ and $\sin(120^\circ-C)\ge2\sin C$ becomes $\tfrac{\sqrt3}2\cos C\ge\tfrac32\sin C$, that is $\tan C\le\tfrac1{\sqrt3}$. The feasible interval is $0^\circ<C\le30^\circ$, closed at $30^\circ$. Now
$$\sin B\sin C=\tfrac12\big(\cos(120^\circ-2C)+\tfrac12\big),$$
which increases with $C$ on this interval. The best value is at $C=30^\circ$, where $B=90^\circ$ and $\sin B\sin C=\tfrac12$. The area is $24\cdot\tfrac{\sqrt3}2\cdot\tfrac12=6\sqrt3$.

__Case $A=120^\circ$.__ Then $B=60^\circ-C$, and the condition becomes $\tan C\le\tfrac{\sqrt3}5$, so $C\le19.1^\circ$ roughly. Here $\sin B\sin C=\tfrac12\big(\cos(60^\circ-2C)-\tfrac12\big)\le\tfrac14$, so the area is at most $24\cdot\tfrac{\sqrt3}2\cdot\tfrac14=3\sqrt3$.

The largest area is $6\sqrt3$, attained by the triangle with $B=90^\circ$ ({{ref:fig:arc}}). Without the condition, the best triangle would be equilateral with area $9\sqrt3$, which has $AC=AB$ and is not allowed.

{{fig:arc}}`
    },
    "c-attain": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`Over all triangles with $AB=1$ and $AC=2$, what is the largest possible $\angle A$?`,
      choices: [String.raw`$120^\circ$`, String.raw`$150^\circ$`, String.raw`There is none: $\angle A$ can be as close to $180^\circ$ as we like, but $180^\circ$ is a degenerate triangle.`, String.raw`$90^\circ$`],
      solution: String.raw`Choice C. Every angle $0^\circ<A<180^\circ$ gives a triangle with these two sides, and $BC^2=5-4\cos A$ grows toward $9$. At $A=180^\circ$ the points are collinear with $BC=3$. The feasible interval is open at that end, so there is a supremum but no maximum.`
    },
    "e-aime14": {
      kind: "example",
      slug: "2014-aime-ii-12",
      title: String.raw`The condition is an angle`,
      solution: String.raw`Write $x=3A$ and $y=3B$. Then $3C=540^\circ-x-y$ and $\cos3C=-\cos(x+y)$, so the condition reads $\cos x+\cos y=1+\cos(x+y)$. By the sum-to-product and double-angle formulas,
$$2\cos\tfrac{x+y}2\cos\tfrac{x-y}2=2\cos^2\tfrac{x+y}2,$$
so $\cos\tfrac{x+y}2\big(\cos\tfrac{x-y}2-\cos\tfrac{x+y}2\big)=0$, that is
$$\cos\tfrac{x+y}2\cdot\sin\tfrac x2\cdot\sin\tfrac y2=0.$$
Now $\sin\tfrac{3A}2=0$ with $0<\tfrac{3A}2<270^\circ$ forces $A=120^\circ$, the same for $B$, and $\cos\tfrac{3(A+B)}2=\cos\big(270^\circ-\tfrac{3C}2\big)=-\sin\tfrac{3C}2=0$ forces $C=120^\circ$. So some angle is $120^\circ$.

The $120^\circ$ angle is the largest, so the side opposite it is the longest. If it lies between the sides $10$ and $13$, the third side is $\sqrt{100+169+130}=\sqrt{399}$. If $13$ is opposite it, the third side $c$ solves $169=100+c^2+10c$, so $c=-5+\sqrt{94}<13$. The side $10$ cannot be opposite it. The maximum is $\sqrt{399}$ ({{ref:fig:aime14}}), and $m=\boxed{399}$.

{{fig:aime14}}`
    },
    "p-umd21": {
      kind: "practice",
      slug: "2021-umd-hsmc-part-i-21",
      answer: "A",
      solution: String.raw`Place $C$ and the ray $CB$ first. The point $B$ lies on that ray at distance $c$ from $A$, so it is an intersection of the ray with the circle about $A$ of radius $c$ ({{ref:fig:umd21}}). The distance from $A$ to the line of the ray is $10\sin30^\circ=5$. For $c<5$ there is no intersection and for $c=5$ only the tangent point. For $5<c<10$ the circle meets the ray twice, both on the ray beyond $C$, giving two triangles. For $c\ge10$ the second intersection is at $C$ or behind it, leaving one triangle. So $(a,b)=(5,10)$ and $b-a=5$, choice A.

{{fig:umd21}}`
    },
    "p-umd15": {
      kind: "practice",
      slug: "2015-umd-hsmc-part-i-18",
      answer: "D",
      solution: String.raw`The points $C$ with $\angle ACB\ge90^\circ$ lie in the closed disk on diameter $AB$, without $A$ and $B$, and that disk reaches distance $\tfrac12AB$ from line $AB$ only at the top and bottom of its circle ({{ref:fig:umd15}}). A point with $CH\ge\tfrac12AB$ therefore has $\angle ACB\le90^\circ$, with equality only for the isosceles right triangle. The largest value is $90^\circ$ and it is attained, choice D.

{{fig:umd15}}`
    },
    "p-perim": {
      kind: "practice",
      answer: "18",
      problem: String.raw`A triangle $ABC$ has $BC=6$ and $\angle A=60^\circ$. Find its largest possible perimeter.`,
      hints: [String.raw`Write $AB+AC=2R(\sin B+\sin C)$ with $B+C=120^\circ$.`],
      solution: String.raw`By {{ref:chord}}, $2R=\tfrac{6}{\sin60^\circ}=4\sqrt3$. With $B+C=120^\circ$,
$$\begin{aligned}AB+AC&=4\sqrt3(\sin B+\sin C)\\&=8\sqrt3\sin60^\circ\cos\tfrac{B-C}2\\&=12\cos\tfrac{B-C}2.\end{aligned}$$
The feasible interval is $-120^\circ<B-C<120^\circ$, and $B-C=0$ lies inside it. So the largest perimeter is $6+12=18$, attained by the equilateral triangle ({{ref:fig:perim}}).

{{fig:perim}}`
    },
    "p-approach": {
      kind: "practice",
      answer: "sqrt(3)/2",
      problem: String.raw`A triangle $ABC$ has $BC=2$, $\angle A=90^\circ$ and $AB\le1$. Find its largest possible area.`,
      solution: String.raw`With $AB=x$, $AC=\sqrt{4-x^2}$ and the area is $\tfrac12x\sqrt{4-x^2}$. The feasible interval is $0<x\le1$. The function $x^2(4-x^2)$ increases for $x^2<2$, so it increases on the whole interval, and the best value is at the included end $x=1$: the area is $\tfrac12\sqrt3=\tfrac{\sqrt3}2$ ({{ref:fig:approach}}). The unconstrained best, $x=\sqrt2$ with area $1$, is not feasible.

{{fig:approach}}`
    },
    "e-alt": {
      kind: "example",
      title: String.raw`Two sides replaced by one diagonal`,
      problem: String.raw`A hexagon inscribed in a circle has sides $3,5,3,5,3,5$ in order. Find the radius of the circle.`,
      solution: String.raw`Let the sides $3$ and $5$ have central angles $\varphi$ and $\psi$. The six central angles add to $360^\circ$, so $\varphi+\psi=120^\circ$. By {{ref:cyclic}}, $\angle ABC=180^\circ-60^\circ=120^\circ$, and
$$AC^2=9+25+15=49,$$
so $AC=7$. Also by {{ref:cyclic}}, $AC=2R\sin60^\circ$, so $R=\tfrac7{\sqrt3}=\tfrac{7\sqrt3}3$. The triangle $ACE$ is equilateral with side $7$ ({{ref:fig:alt}}).

{{fig:alt}}`
    },
    "e-pumac09": {
      kind: "example",
      slug: "2009-pumac-division-a-geometry-7",
      title: String.raw`The area is a quarter of a diagonal squared`,
      solution: String.raw`Let $AB=BC=x$ and $CD=DE=y$. Cut the pentagon into triangles $ABC$, $CDE$ and $ACE$.

- Triangle $ABC$ has apex $150^\circ$, so its base angles are $15^\circ$, $AC=2x\sin75^\circ$ and $[ABC]=\tfrac12x^2\sin150^\circ=\tfrac{x^2}4$.
- Triangle $CDE$ has apex $30^\circ$, so its base angles are $75^\circ$, $CE=2y\sin15^\circ$ and $[CDE]=\tfrac{y^2}4$.
- At $C$, $\angle ACE=165^\circ-15^\circ-75^\circ=75^\circ$, so $[ACE]=\tfrac12\cdot AC\cdot CE\sin75^\circ=2xy\sin^275^\circ\sin15^\circ$.

Since $2\sin75^\circ\sin15^\circ=\cos60^\circ=\tfrac12$, the last area is $\tfrac{xy\sin75^\circ}2=\tfrac{xy\cos15^\circ}2$. The total is
$$\tfrac14\big(x^2+y^2+2xy\cos15^\circ\big).$$
In triangle $BCD$, $\angle BCD=165^\circ$ and $BD^2=x^2+y^2-2xy\cos165^\circ$, which is the same bracket. So the area is $\tfrac{BD^2}4=\boxed{9}$, whatever $x$ and $y$ are.`
    },
    "c-drift": {
      kind: "checkpoint",
      answer: "A",
      q: String.raw`A walker takes steps of length $1$ and turns $50^\circ$ to the left after each step. Which statement is true?`,
      choices: [String.raw`The walker first returns to the start after $36$ steps.`, String.raw`The walker never returns, because $50$ does not divide $360$.`, String.raw`The walker returns after $8$ steps, when the turns pass $360^\circ$.`, String.raw`The walker returns after $7$ steps, the nearest whole number to $\tfrac{360}{50}$.`],
      solution: String.raw`Choice A. The steps point at $0^\circ,50^\circ,100^\circ,\dots$, so by {{ref:closure}} the walker is back after $n$ steps exactly when $\sum_{k=0}^{n-1}\cos50k^\circ$ and $\sum_{k=0}^{n-1}\sin50k^\circ$ are both $0$. These are the coordinates of a sum of unit vectors whose directions advance by $50^\circ$, and such a sum is $0$ exactly when the directions spread evenly around the circle, that is, when $50n$ is a multiple of $360$. The least such $n$ is $36$, after $1800^\circ$ of turning. After $8$ steps the turns have passed $360^\circ$, but the steps do not balance.`
    },
    "p-chord": {
      kind: "practice",
      answer: "sqrt(21)/3",
      problem: String.raw`A hexagon inscribed in a circle has sides $1,2,1,2,1,2$ in order. Find the radius of the circle.`,
      solution: String.raw`As in the example, the central angles of a side $1$ and a side $2$ add to $120^\circ$, so $\angle ABC=120^\circ$ and $AC^2=1+4+2=7$. Then $R=\tfrac{\sqrt7}{2\sin60^\circ}=\tfrac{\sqrt7}{\sqrt3}=\tfrac{\sqrt{21}}3$ ({{ref:fig:chord}}).

{{fig:chord}}`
    },
    "p-turns": {
      kind: "practice",
      answer: "6",
      problem: String.raw`A path starts at $A$ and takes steps of lengths $1,2,3,4,5,6$ in order, turning $60^\circ$ to the left after each step. How far from $A$ does it end?`,
      hints: [String.raw`The steps of lengths $k$ and $k+3$ point in opposite directions.`],
      solution: String.raw`The directions are $0^\circ,60^\circ,\dots,300^\circ$. Steps $k$ and $k+3$ point in opposite directions, so each pair adds to a step of length $3$ in the direction of the longer one: $3u(180^\circ)+3u(240^\circ)+3u(300^\circ)$. The outer two add to $3u(240^\circ)$, because $u(180^\circ)+u(300^\circ)=u(240^\circ)$. So the end is $6u(240^\circ)$ from $A$, at distance $6$ ({{ref:fig:turns}}). The turns add to $300^\circ$, and the path does not close.

{{fig:turns}}`
    },
    "p-cmimc21": {
      kind: "practice",
      slug: "2021-cmimc-geometry-division-1-4",
      answer: "21sqrt(5)/10",
      hints: [String.raw`Take the hexagon convex. Each angle of the hexagon is the apex angle of an isosceles triangle with legs $s$, in two ways.`],
      solution: String.raw`Let $s$ be the side, and let triangles $ABC$, $CDE$, $EFA$ have apex angles $\beta$, $\delta$, $\varphi$, so $\sin\tfrac\beta2=\tfrac7{2s}$, $\sin\tfrac\delta2=\tfrac8{2s}$, $\sin\tfrac\varphi2=\tfrac9{2s}$. Take the hexagon convex, as in {{ref:fig:cmimc21}}. Its angles at $B$, $D$, $F$ are $\beta$, $\delta$, $\varphi$.

The congruence gives $DF=7$, $FB=8$, $BD=9$, so triangles $DEF$, $FAB$, $BCD$ are isosceles with legs $s$ and bases $7$, $8$, $9$. Their apex angles are again $\beta$, $\delta$, $\varphi$, and these are the angles of the hexagon at $E$, $A$, $C$. The six angles add to $720^\circ$, so $\beta+\delta+\varphi=360^\circ$.

So $\tfrac\beta2$, $\tfrac\delta2$, $\tfrac\varphi2$ are the angles of a triangle, and the sides $7$, $8$, $9$ satisfy $7=2s\sin\tfrac\beta2$, and so on. By the law of sines, $s$ is the circumradius of the triangle with sides $7$, $8$, $9$. Its area is $\sqrt{12\cdot5\cdot4\cdot3}=12\sqrt5$, so
$$s=\frac{7\cdot8\cdot9}{4\cdot12\sqrt5}=\frac{21\sqrt5}{10}.$$
In the figure, $B$, $D$, $F$ are the reflections of the circumcenter of $ACE$ in its sides, which is the same statement.

{{fig:cmimc21}}`
    },
    "e-house": {
      kind: "example",
      title: String.raw`A pentagon from its directions`,
      problem: String.raw`A pentagon $ABCDE$, listed counterclockwise, has sides pointing at $0^\circ$, $90^\circ$, $135^\circ$, $180^\circ$, $270^\circ$, with $AB=6$, $BC=2$ and $EA=5$ ({{ref:fig:house}}). Find $CD$, $DE$ and the area.

{{fig:house}}`,
      solution: String.raw`Write $s_3=CD$ and $s_4=DE$. By {{ref:edges}} the edges add to zero:
$$\begin{aligned}x:&\quad6-\tfrac{s_3}{\sqrt2}-s_4=0,\\ y:&\quad2+\tfrac{s_3}{\sqrt2}-5=0.\end{aligned}$$
So $s_3=3\sqrt2$ and $s_4=3$. The edges are $e_1=(6,0)$, $e_2=(0,2)$, $e_3=(-3,3)$, $e_4=(-3,0)$, $e_5=(0,-5)$. The ten determinants $\det(e_i,e_j)$ with $i<j$ are
$$\begin{aligned}&12,\ 18,\ 0,\ -30,\ 6,\\&6,\ 0,\ 9,\ 15,\ 15,\end{aligned}$$
taken in the order $(1,2),(1,3),(1,4),(1,5),(2,3),(2,4),(2,5),(3,4),(3,5),(4,5)$. Their sum is $51$, so the area is $\tfrac{51}2$.

The lengths could also have been read off a triangle: extending $BC$ and $ED$ cuts off a right isosceles triangle with hypotenuse $CD$, so the sines of $45^\circ$ give the same lengths.`
    },
    "c-sign": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`The edges $e_1,\dots,e_n$ of a polygon of area $K$ are listed clockwise. What is $\sum_{i<j}\det(e_i,e_j)$?`,
      choices: [String.raw`$2K$`, String.raw`$-2K$`, String.raw`$K$`, String.raw`$0$, because the edges add to zero`],
      solution: String.raw`Choice B. {{ref:edges}} gives twice the signed area, and the signed area is negative for clockwise order. The closure $\sum e_i=0$ makes $\sum_{i,j}\det(e_i,e_j)=0$ over all ordered pairs, but the sum over $i<j$ is not that sum.`
    },
    "e-hmmt22": {
      kind: "example",
      slug: "2022-hmmt-november-theme-7",
      title: String.raw`Six sticks around an equiangular hexagon`,
      solution: String.raw`Let the sides be $a_1,\dots,a_6$ in order. The hexagon closes exactly when $a_1-a_4=a_5-a_2=a_3-a_6=d$ for some $d$. So $\{1,\dots,6\}$ splits into three pairs with the same difference $|d|$, one pair on each pair of opposite sides. The splits are $\{1,2\},\{3,4\},\{5,6\}$ with $|d|=1$ and $\{1,4\},\{2,5\},\{3,6\}$ with $|d|=3$. A difference of $2$ is impossible, because the pair containing $5$ would be $\{3,5\}$ and then $6$ has no partner.

The odd-numbered sides $a_1,a_3,a_5$ take the larger number of each pair if $d>0$ and the smaller if $d<0$. Since $a_2=a_5-d$,
$$a_1+a_2+a_3=(a_1+a_3+a_5)-d,$$
so the area formula of this section depends only on the set $\{a_1,a_3,a_5\}$ and on $d$:

- $d=1$: the odd sides are $2,4,6$, and the area is $\tfrac{\sqrt3}4(11^2-56)=\tfrac{65\sqrt3}4$.
- $d=-1$: the odd sides are $1,3,5$, and the area is $\tfrac{\sqrt3}4(10^2-35)=\tfrac{65\sqrt3}4$.
- $d=3$: the odd sides are $4,5,6$, and the area is $\tfrac{\sqrt3}4(12^2-77)=\tfrac{67\sqrt3}4$.
- $d=-3$: the odd sides are $1,2,3$, and the area is $\tfrac{\sqrt3}4(9^2-14)=\tfrac{67\sqrt3}4$.

There are two possible areas, and their sum is $\tfrac{132\sqrt3}4=\boxed{33\sqrt3}$. {{ref:fig:hmmt22}} shows the arrangement $1,6,2,4,3,5$.

{{fig:hmmt22}}`
    },
    "c-order": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`The edge vectors of a closed polygon are put in a different order, head to tail. Which statement is true?`,
      choices: [String.raw`The path no longer closes.`, String.raw`The new polygon has the same area.`, String.raw`The path still closes, but the shape and the area can change.`, String.raw`The new polygon is congruent to the old one.`],
      solution: String.raw`Choice C. The sum of the vectors does not depend on their order, so the path still closes by {{ref:closure}}. The sum in {{ref:edges}} does depend on the order, since it uses only the pairs $i<j$. The six sticks of the equiangular hexagon example close up with two different areas.`
    },
    "p-equi": {
      kind: "practice",
      answer: "115sqrt(3)/4",
      problem: String.raw`An equiangular hexagon $ABCDEF$ has $AB=2$, $BC=7$, $CD=3$ and $DE=5$ ({{ref:fig:equi}}). Find its area.

{{fig:equi}}`,
      solution: String.raw`The closure equations $a_1-a_4=a_5-a_2=a_3-a_6$ give $2-5=a_5-7=3-a_6$, so $EF=4$ and $FA=6$. Then
$$[ABCDEF]=\tfrac{\sqrt3}4\big(12^2-2^2-3^2-4^2\big)=\tfrac{115\sqrt3}4.$$`
    },
    "p-amc21": {
      kind: "practice",
      slug: "2021-fall-amc-12a-14",
      answer: "E",
      solution: String.raw`Let the side be $s$. The three acute angles are apexes of isosceles triangles with legs $s$ and apex $30^\circ$, each of area $\tfrac12s^2\sin30^\circ=\tfrac{s^2}4$. Their bases form an equilateral triangle in the middle, of side $2s\sin15^\circ$. The hexagon is the middle triangle with the three isosceles triangles attached, so its area is
$$\frac{3s^2}4+\frac{\sqrt3}4\cdot4s^2\sin^215^\circ=\frac{3s^2}4+\frac{\sqrt3(2-\sqrt3)s^2}4=\frac{\sqrt3s^2}2.$$
Setting this equal to $6\sqrt3$ gives $s^2=12$, so $s=2\sqrt3$ and the perimeter is $12\sqrt3$, choice E.`
    },
    "p-amc18": {
      kind: "practice",
      slug: "2018-amc-10b-17",
      answer: "B",
      solution: String.raw`Let the side be $s$. Then $AP=BQ=\tfrac{8-s}2$, and by symmetry $QC=DR=\tfrac{6-s}2$. The side $BC$ is the hypotenuse of the corner triangle at $Q$ ({{ref:fig:amc18}}), so
$$\Big(\frac{8-s}2\Big)^2+\Big(\frac{6-s}2\Big)^2=s^2.$$
This simplifies to $s^2+14s-50=0$, so $s=-7+\sqrt{99}=-7+3\sqrt{11}$. Then $k+m+n=-7+3+11=7$, choice B.

{{fig:amc18}}`
    },
    "r-radius": {
      kind: "practice",
      answer: "8",
      problem: String.raw`A point $Z$ on a circle sees a chord $XY$ of length $8$ at an angle $\angle XZY=150^\circ$ ({{ref:fig:rradius}}). Find the radius.

{{fig:rradius}}`,
      solution: String.raw`By {{ref:chord}}, $XY=2R\sin150^\circ=R$, so $R=8$. An inscribed angle and its supplement have the same sine, so the angle at a point of the other arc gives the same radius.`
    },
    "r-sign": {
      kind: "practice",
      answer: "-sqrt(3)",
      problem: String.raw`Let $A=(0,0)$, $B=(5,0)$ and $C=(0,5)$. The ray from $A$ making a counterclockwise angle of $120^\circ$ with ray $AB$ meets line $BC$ at $D$. Find the signed ratio $BD/DC$.`,
      solution: String.raw`The turn from $AB$ to $AD$ is $120^\circ$ and the turn from $AD$ to $AC$ is $90^\circ-120^\circ=-30^\circ$. By {{ref:ratio}},
$$\frac{BD}{DC}=\frac{5\sin120^\circ}{5\sin(-30^\circ)}=-\sqrt3.$$
The negative ratio puts $D$ beyond $C$ ({{ref:fig:rsign}}).

{{fig:rsign}}`
    },
    "r-tsub": {
      kind: "practice",
      answer: "3/4",
      problem: String.raw`A triangle has sides $5$, $5$, $6$, and $A$ is the angle opposite the side $6$. Find $t=\tan\tfrac A2$ by writing the law of cosines with $\cos A=\tfrac{1-t^2}{1+t^2}$.`,
      solution: String.raw`The law of cosines gives
$$36=50-50\cdot\frac{1-t^2}{1+t^2}.$$
So $\tfrac{1-t^2}{1+t^2}=\tfrac7{25}$, which gives $32t^2=18$ and $t=\tfrac34$, the positive root since $\tfrac A2$ is acute. As a check, the altitude to the side $6$ splits the triangle into two $3$-$4$-$5$ right triangles, and $\tan\tfrac A2=\tfrac34$.`
    },
    "r-close": {
      kind: "practice",
      answer: "1",
      problem: String.raw`A path starts at $A$ and takes steps of lengths $1$, $2$, $1$, $1$ in order, turning $90^\circ$ to the left after each step. How far from $A$ does it end?`,
      solution: String.raw`By {{ref:closure}}, the end is $u(0^\circ)+2u(90^\circ)+u(180^\circ)+u(270^\circ)=(1,0)+(0,2)+(-1,0)+(0,-1)=(0,1)$, at distance $1$ from $A$ ({{ref:fig:rclose}}). The turns add to $360^\circ$ after the last step, but the lengths do not balance.

{{fig:rclose}}`
    },
    "r-feasible": {
      kind: "practice",
      answer: "20",
      problem: String.raw`A triangle $ABC$ has $BC=10$ and $\angle A=30^\circ$. Find the largest possible length of $AB$.`,
      solution: String.raw`By {{ref:chord}}, $2R=\tfrac{10}{\sin30^\circ}=20$, so $AB=20\sin C$. The feasible interval for $C$ is $0^\circ<C<150^\circ$, which contains $90^\circ$. So the largest value is $20$, attained when $C=90^\circ$ and $AB$ is a diameter ({{ref:fig:rfeasible}}).

{{fig:rfeasible}}`
    },
    "r-amc03": {
      kind: "practice",
      slug: "2003-amc-12b-21",
      answer: "D",
      solution: String.raw`The angle of triangle $ABC$ at $B$ is $\pi-\alpha$ ({{ref:fig:amc03}}), so by the law of cosines
$$AC^2=64+25-80\cos(\pi-\alpha)=89+80\cos\alpha.$$
Then $AC<7$ exactly when $\cos\alpha<-\tfrac12$, that is $\tfrac{2\pi}3<\alpha<\pi$. This interval is a third of $(0,\pi)$, so the probability is $\tfrac13$, choice D.

{{fig:amc03}}`
    },
    "r-aime06": {
      kind: "practice",
      slug: "2006-aime-ii-1",
      answer: "46",
      solution: String.raw`The six angles add to $720^\circ$, so the four equal angles are $135^\circ$ each, and the direction turns by $90^\circ,45^\circ,45^\circ,90^\circ,45^\circ,45^\circ$ at $A,B,C,D,E,F$. With side $s$ and $AB$ pointing at $0^\circ$, the sides point at $0^\circ,45^\circ,90^\circ,180^\circ,225^\circ,270^\circ$ ({{ref:fig:aime06}}). The hexagon is a square of side $s+\tfrac s{\sqrt2}$ with two right isosceles corners of legs $\tfrac s{\sqrt2}$ cut off, so its area is
$$s^2\Big(1+\tfrac1{\sqrt2}\Big)^2-\frac{s^2}2=s^2(1+\sqrt2).$$
Then $s^2=2116$ and $AB=\boxed{46}$.

{{fig:aime06}}`
    },
    "r-amc12": {
      kind: "practice",
      slug: "2012-amc-12b-21",
      answer: "A",
      hints: [String.raw`Let $\theta=\angle BAX$. Use the law of sines in triangle $ABX$, and in the two triangles on side $EF$.`],
      solution: String.raw`Let the square have side $s$ and let $\theta=\angle BAX$. Every angle of the hexagon is $120^\circ$, so $\angle ZAF=30^\circ-\theta$.

- In triangle $ABX$, $\angle AXB=60^\circ-\theta$ and the law of sines gives $s\sin(60^\circ-\theta)=40\sin120^\circ=20\sqrt3$.
- In triangle $AFZ$, $\angle AZF=30^\circ+\theta$, so $\angle YZE=60^\circ-\theta$ and in triangle $ZEY$, $\angle ZYE=\theta$. The law of sines in both gives $FZ=\tfrac{s\sin(30^\circ-\theta)}{\sin120^\circ}$ and $ZE=\tfrac{s\sin\theta}{\sin120^\circ}$.

Adding, $EF\sin120^\circ=s\big(\sin(30^\circ-\theta)+\sin\theta\big)=2s\sin15^\circ\cos\varphi$ with $\varphi=15^\circ-\theta$. Since $2\sin15^\circ=\tfrac{\sqrt3-1}{\sqrt2}$, this gives $s\cos\varphi=\tfrac{41\sqrt6}2$. The first equation is $s\sin(45^\circ+\varphi)=20\sqrt3$, that is $s\sin\varphi+s\cos\varphi=20\sqrt6$, so $s\sin\varphi=-\tfrac{\sqrt6}2$. Then
$$s^2=\frac{6\cdot41^2+6}4=2523=3\cdot29^2,$$
and $s=29\sqrt3$, choice A.`
    },
    "r-amc24": {
      kind: "practice",
      slug: "2024-amc-12b-22",
      answer: "C",
      hints: [String.raw`Show that $\angle B=2\angle A$ forces $b^2=a(a+c)$.`],
      solution: String.raw`By the law of sines $b=2a\cos A$, and the law of cosines $a^2=b^2+c^2-2bc\cos A=b^2+c^2-\tfrac{b^2c}a$ rearranges to $a(a-c)(a+c)=b^2(a-c)$. If $a=c$ then $A=C$ and $B=2A$ makes the triangle a right isosceles one, which has no integer sides. So
$$b^2=a(a+c),\qquad a<b<2a,$$
the bounds because $b=2a\cos A$ with $0^\circ<A<60^\circ$. For $a=1,2,3$ no $b$ in range makes $c=\tfrac{b^2}a-a$ a positive integer. For $a=4$, $b=6$ gives $c=5$, the triangle $4,6,5$ of {{ref:fig:amc24}}. A triangle with $a\ge8$ has perimeter at least $8+9+1=18$, and $a=5,6,7$ need $a\mid b^2$ with $a<b<2a$, which fails. The least perimeter is $15$, choice C.

{{fig:amc24}}`
    },
    "r-aime87": {
      kind: "practice",
      slug: "1987-aime-9",
      answer: "33",
      solution: String.raw`The three angles at $P$ add to $360^\circ$, so each is $120^\circ$. With $PC=x$, the law of cosines gives
$$\begin{aligned}AB^2&=196,\\ BC^2&=36+6x+x^2,\\ CA^2&=100+10x+x^2.\end{aligned}$$
The right angle at $B$ gives $AB^2+BC^2=CA^2$, so $232+6x=100+10x$ and $x=\boxed{33}$.`
    },
    "r-ahsme85": {
      kind: "practice",
      slug: "1985-ahsme-28",
      answer: "B",
      solution: String.raw`By the law of sines, $\tfrac{\sin3A}{\sin A}=\tfrac{48}{27}=\tfrac{16}9$, and $\tfrac{\sin3A}{\sin A}=3-4\sin^2A$. So $\sin^2A=\tfrac{11}{36}$, and $\cos A=\tfrac56$ because $4A<180^\circ$ makes $A$ acute. Then $\cos2A=2\cdot\tfrac{25}{36}-1=\tfrac7{18}$. Since $B=180^\circ-4A$,
$$\begin{aligned}b&=a\cdot\frac{\sin4A}{\sin A}=27\cdot4\cos A\cos2A\\&=27\cdot4\cdot\frac56\cdot\frac7{18}=35,\end{aligned}$$
choice B.`
    },
    "r-aime24": {
      kind: "practice",
      slug: "2024-aime-ii-5",
      answer: "80",
      hints: [String.raw`Each corner triangle is similar to the big triangle, with ratio $s$ over the matching side.`],
      solution: String.raw`Let the big triangle $PQR$ have sides $p$, $q$, $r$ opposite $P$, $Q$, $R$, and let the hexagon have side $s$. The hexagon sides that do not lie on the big triangle are parallel to its sides and cut off three corner triangles similar to $PQR$ ({{ref:fig:aime24}}). The corner at $Q$ has its cut side, parallel to $PR$, equal to $s$, so its ratio is $\tfrac sq$ and its side along $QR$ is $\tfrac{sp}q$. Side $QR$ is made of the corner at $Q$, a hexagon side and the corner at $R$:
$$p=\frac{sp}q+s+\frac{sp}r,\qquad\text{so}\qquad\frac1s=\frac1p+\frac1q+\frac1r.$$
With $\tfrac1{200}+\tfrac1{240}+\tfrac1{300}=\tfrac{6+5+4}{1200}=\tfrac1{80}$, the side is $\boxed{80}$.

{{fig:aime24}}`
    },
    "r-amc13b": {
      kind: "practice",
      slug: "2013-amc-12b-24",
      answer: "A",
      hints: [String.raw`Menelaus in triangle $ANC$ with the line $BXM$ relates $NC$ to $AN$ and $BN$.`],
      solution: String.raw`Let $BN=x$ and $AN=m$. Menelaus' theorem in triangle $ANC$ with the line through $B$, $X$, $M$, and $CM=MA$, gives $\tfrac{AB}{BN}\cdot\tfrac{NX}{XC}=1$, that is $\tfrac{m+x}x\cdot\tfrac{x}{NC-x}=1$, so $NC=m+2x$ ({{ref:fig:amc13b}}). The equilateral triangle makes $\angle BNC=60^\circ$ and $\angle ANC=120^\circ$. The law of cosines in $ANC$ and $BNC$ gives
$$\begin{aligned}4&=3m^2+6mx+4x^2,\\ BC^2&=m^2+3mx+3x^2.\end{aligned}$$
The bisector gives $\tfrac{AN}{NB}=\tfrac{AC}{BC}$, so $BC=\tfrac{2x}m$. With $r=\tfrac xm$, the two equations are $m^2(1+3r+3r^2)=4r^2$ and $m^2(3+6r+4r^2)=4$. Dividing,
$$4r^4+6r^3-3r-1=(2r+1)(r+1)(2r^2-1)=0,$$
so $r=\tfrac1{\sqrt2}$. Then
$$x^2=r^2m^2=\frac{2}{5+3\sqrt2}=\frac{10-6\sqrt2}7,$$
choice A.

{{fig:amc13b}}`
    },
    "r-amc21": {
      kind: "practice",
      slug: "2021-spring-amc-12a-24",
      answer: "D",
      hints: [String.raw`$QR$ is a chord of $\Omega$ seen from $P$ at $60^\circ$, which gives the radius of $\Omega$. Then find how far each center is from line $QR$.`],
      solution: String.raw`By {{ref:chord}}, $QR=2r\sin60^\circ$ gives the radius $r=3$ of $\Omega$. Put the center $O$ of $\Gamma$ at the origin and $P=(p,0)$, so $\Omega$ has center $O'=(p,3)$ ({{ref:fig:amc21s}}). The common chord $QR$ is perpendicular to $OO'$, at distance $\sqrt{49-\tfrac{27}4}=\tfrac{13}2$ from $O$ and $\sqrt{9-\tfrac{27}4}=\tfrac32$ from $O'$. So $OO'=5$ or $8$. Then $p^2+9=25$ or $64$, and $p^2=55$ puts $P$ off the diameter, so $p=4$.

Along the unit vector $\tfrac15(4,3)$ from $O$ to $O'$, the line $QR$ is at $\tfrac{13}2$ and $P$ projects to $\tfrac{16}5$. So $P$ is $\tfrac{13}2-\tfrac{16}5=\tfrac{33}{10}$ from $QR$, on the far side from $O'$, as the $60^\circ$ angle requires. The area is
$$\tfrac12\cdot3\sqrt3\cdot\tfrac{33}{10}=\frac{99\sqrt3}{20},$$
and $a+b+c=122$, choice D.

{{fig:amc21s}}`
    },
    "h-aime13": {
      kind: "practice",
      slug: "2013-aime-ii-10",
      answer: "146",
      hints: [String.raw`Let $d$ be the distance from $O$ to the line. Write $KL$ and the distance from $B$ to the line in terms of $d$.`],
      solution: String.raw`Let $d$ be the distance from $O$ to the line $AKL$. Then $KL=2\sqrt{13-d^2}$. The point $B$ lies on segment $OA$ with $AB=4$, so its distance from the line through $A$ is $d\cdot\tfrac{AB}{AO}=\tfrac{4d}{4+\sqrt{13}}$ ({{ref:fig:aime13}}). The area is
$$[BKL]=\frac{4d\sqrt{13-d^2}}{4+\sqrt{13}}.$$
The feasible interval is $0\le d<\sqrt{13}$, and $d^2(13-d^2)$ is largest at $d^2=\tfrac{13}2$, inside it, where $d\sqrt{13-d^2}=\tfrac{13}2$. So the maximum is
$$\frac{26}{4+\sqrt{13}}=\frac{26(4-\sqrt{13})}3=\frac{104-26\sqrt{13}}3,$$
and $a+b+c+d=104+26+13+3=\boxed{146}$.

{{fig:aime13}}`
    },
    "h-aime00": {
      kind: "practice",
      slug: "2000-aime-i-14",
      answer: "571",
      hints: [String.raw`Let $\angle A=a$ and chase the isosceles triangles: $\angle QBP=\tfrac a2$ and $\angle BPC=\tfrac{3a}2$.`, String.raw`The law of sines in triangle $BPC$ gives an equation in $a$ alone.`],
      solution: String.raw`Let $\angle A=a$ and take $AP=PQ=QB=BC=1$. In triangle $APQ$, $\angle PQA=a$, so $\angle PQB=180^\circ-a$ and the isosceles triangle $PQB$ has $\angle QBP=\angle QPB=\tfrac a2$ and $BP=2\cos\tfrac a2$. The exterior angle of triangle $ABP$ at $P$ is $\angle BPC=\tfrac{3a}2$, and $C=90^\circ-\tfrac a2$. The law of sines in triangle $BPC$ gives
$$\frac{1}{\sin\frac{3a}2}=\frac{2\cos\frac a2}{\cos\frac a2}=2,$$
so $\sin\tfrac{3a}2=\tfrac12$ and $a=20^\circ$ or $a=100^\circ$. The second is not feasible: then $B=40^\circ$ is smaller than $\angle QBP=50^\circ$. So $a=20^\circ$, $\angle ACB=80^\circ$ and $\angle APQ=180^\circ-2a=140^\circ$ ({{ref:fig:aime00}}). Then $r=\tfrac{80}{140}=\tfrac47$ and $\lfloor1000r\rfloor=\boxed{571}$.

{{fig:aime00}}`
    },
    "h-aime03": {
      kind: "practice",
      slug: "2003-aime-ii-14",
      answer: "51",
      hints: [String.raw`Opposite sides are equal and parallel, so the hexagon is symmetric about its center. Which heights must be opposite?`, String.raw`$F$ is $B$ turned through $120^\circ$ about $A$.`],
      solution: String.raw`Each side equals its opposite side and is parallel to it, so the hexagon is symmetric about the midpoint of $AD$, and opposite vertices have heights adding to $10$. So $D$ has height $10$, $E$ has height $8$, and $C$ and $F$ have heights $4$ and $6$. Reflecting in the $y$-axis if needed, take $b>0$ and the vertices counterclockwise. Then $F$ is $B$ turned $120^\circ$ about $A$, so $y_F=\tfrac{\sqrt3}2b-1$.

If $y_F=4$, then $b=\tfrac{10}{\sqrt3}$ and $F=\big(-\tfrac8{\sqrt3},4\big)$. The side has $s^2=\tfrac{112}3$, $CD=-FA=\big(-\tfrac8{\sqrt3},4\big)$, and $BC$ rises by $4$ with length $s$, so $BC=\big(\pm\tfrac8{\sqrt3},4\big)$. The minus sign makes $BC$ parallel to $CD$, so $C=\big(\tfrac{18}{\sqrt3},6\big)$. The vertices are
$$(0,0),\ \big(\tfrac{10}{\sqrt3},2\big),\ \big(\tfrac{18}{\sqrt3},6\big),\ \big(\tfrac{10}{\sqrt3},10\big),\ (0,8),\ \big(-\tfrac8{\sqrt3},4\big)$$
({{ref:fig:aime03h}}), and the shoelace formula gives the area $48\sqrt3$.

If $y_F=6$, then $C$ has height $4$, below $F$, and the same construction gives a hexagon that is not convex. So the answer is $48+3=\boxed{51}$.

{{fig:aime03h}}`
    },
    "h-aime25": {
      kind: "practice",
      slug: "2025-aime-ii-12",
      answer: "19",
      hints: [String.raw`The products $A_1A_i\cdot A_1A_{i+1}$ are all equal, so the lengths from $A_1$ alternate between two values.`, String.raw`Write each side $A_iA_{i+1}$ in terms of $S=A_1A_2+A_1A_{11}$.`],
      solution: String.raw`Let $x_i=A_1A_i$. Each triangle has $\sin\angle A_iA_1A_{i+1}=\tfrac5{13}$ and area $1$, so $x_ix_{i+1}=\tfrac{26}5$. The lengths alternate: $x_2=x_4=\dots=x_{10}=p$ and $x_3=\dots=x_{11}=q$ with $pq=\tfrac{26}5$. Each side $A_iA_{i+1}$ for $2\le i\le10$ satisfies
$$\begin{aligned}A_iA_{i+1}^2&=p^2+q^2-2pq\cdot\tfrac{12}{13}\\&=(p+q)^2-\tfrac{52}5-\tfrac{48}5=S^2-20,\end{aligned}$$
where $S=p+q=A_1A_2+A_1A_{11}$. The perimeter is $S+9\sqrt{S^2-20}=20$, so
$$81(S^2-20)=(20-S)^2,\qquad4S^2+2S-101=0,$$
and $S=\tfrac{9\sqrt5-1}4$, the positive root. The answer is $9+5+1+4=\boxed{19}$.

The nine angles at $A_1$ add to $9\arccos\tfrac{12}{13}\approx203.6^\circ$, so the angle of the polygon at $A_1$ is reflex, which is why the polygon is not convex ({{ref:fig:aime25}}).

{{fig:aime25}}`
    },
    "h-aime18": {
      kind: "practice",
      slug: "2018-aime-i-13",
      answer: "126",
      hints: [String.raw`Let $\alpha=\angle AXB$. Find $AI_1$ and $AI_2$ by the law of sines, and $\angle I_1AI_2$.`, String.raw`The area becomes a constant divided by $\sin\alpha$.`],
      solution: String.raw`Let $\alpha=\angle AXB$, and write $a=32$, $b=34$, $c=30$. In triangle $ABX$, $\angle AI_1B=90^\circ+\tfrac\alpha2$, so the law of sines gives $AI_1=\tfrac{c\sin\frac B2}{\cos\frac\alpha2}$. In triangle $ACX$ the angle at $X$ is $180^\circ-\alpha$, so $AI_2=\tfrac{b\sin\frac C2}{\sin\frac\alpha2}$. The angle $I_1AI_2$ is half of $\angle BAX+\angle XAC$, that is $\tfrac A2$ ({{ref:fig:aime18c}}). So
$$[AI_1I_2]=\tfrac12AI_1\cdot AI_2\sin\tfrac A2=\frac{bc\sin\frac A2\sin\frac B2\sin\frac C2}{\sin\alpha}.$$
The feasible interval for $\alpha$ contains $90^\circ$, because the triangle is acute and the foot of the altitude from $A$ lies inside $BC$. The minimum is at $\alpha=90^\circ$. With $s=48$ and $\sin\tfrac A2=\sqrt{\tfrac{(s-b)(s-c)}{bc}}$ and its analogues,
$$\begin{aligned}bc\sin\tfrac A2\sin\tfrac B2\sin\tfrac C2&=\frac{(s-a)(s-b)(s-c)}a\\&=\frac{16\cdot14\cdot18}{32}=\boxed{126}.\end{aligned}$$

{{fig:aime18c}}`
    }

  },
  review: { title: "Review Problems", items: ["r-radius","r-sign","r-tsub","r-close","r-feasible","r-amc03","r-aime06","r-amc12","r-amc24","r-aime87","r-ahsme85","r-aime24","r-amc13b","r-amc21"] },
  challenge: { title: "Challenge Problems", items: ["h-aime13","h-aime00","h-aime03","h-aime25","h-aime18"] }
};
