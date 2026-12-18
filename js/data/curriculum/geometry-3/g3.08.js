// Geometry III · curriculum/packets/G3.8.md and tools/curriculum/verify/g3_08.py
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["geometry-3/G3.8"] = {
  title: "Complex Geometry",
  opening: {
    body: String.raw`Erect squares $ABDE$ and $ACFG$ outward on two sides of triangle $ABC$, and let $M$ be the midpoint of $BC$. Then join $E$ to $G$.

{{fig:open}}

Look at {{ref:fig:open}} before reading on. Segment $EG$ and the median $AM$ seem to be related, and the relation is not one of the facts that G3.7 makes easy. A square is a quarter turn, and a quarter turn is costly in weights or in ordinary coordinates.

{{item:c-open}}

Put $A$ at $0$ and let $b$ and $c$ be the complex numbers of $B$ and $C$, with $A$, $B$, $C$ counterclockwise. A quarter turn is multiplication by $\pm i$. Since the squares are outward, $E$ is $B$ turned clockwise about $A$ and $G$ is $C$ turned counterclockwise, so
$$e=-ib,\qquad g=ic,\qquad g-e=i(b+c)=2i\,m.$$
One line shows both facts. Since $|2i|=2$, we get $EG=2AM$, and since multiplying by $i$ turns by $90^\circ$, $EG\perp AM$.

This chapter uses that trade. Complex numbers make rotation, scaling and the circle cheap, and they make a general line slightly more expensive. Section 1 reads angles from quotients and asks where to put the origin. Sections 2 and 3 put a circle at the unit circle and derive the chord, the tangent, the reflection and the orthocenter. Section 4 writes every similarity as a formula. Section 5 adds up over regular polygons. Section 6 compares two normalizations, and compares the complex route with the synthetic one.

### From Geometry II to Geometry III

Geometry II handled turns with angle chasing and handled lengths with vectors (G2.13). G3.4 built spiral similarities from circles and composed them about different centers. G3.7 gave each point weights that made incidence easy. Here each point gets one complex number. Turning, scaling and reflecting become arithmetic, and the circumcircle becomes the set where $\bar z=1/z$.

### What you need

- Complex arithmetic, conjugates, polar form and roots of unity (A2.20.1–5).
- Directed angles and the inscribed angle theorem (G3.1.1, G2.6.3–4).
- Spiral similarities, their two correspondences and their compositions (G3.4.1–5).
- The orthocenter, its reflections and the nine-point circle (G2.8.1, G3.2.3).
- Two-by-two linear systems (A2.21.3).`
  },
  sections: {
    "G3.8.1": {
      body: String.raw`Write each point as one complex number: $A$ is $a$, $B$ is $b$, and the displacement from $A$ to $B$ is $b-a$. A complex number of modulus $r$ and argument $\theta$ multiplies a displacement by $r$ and turns it by $\theta$ (A2.20.2). So a ratio of two displacements records two things at once: how much longer one is, and how far it is turned.

### Quotients measure angles

:::theorem quotient | The quotient of two displacements | complex quotient
If $A\ne B$ and $A\ne C$, then
$$\frac{c-a}{b-a}=\frac{AC}{AB}\,e^{i\theta},$$
where $\theta$ is the counterclockwise angle that turns ray $AB$ onto ray $AC$.
:::

{{fig:quot}}

The order matters. In {{ref:fig:quot}} the quotient $(c-a)/(b-a)$ turns ray $AB$ onto ray $AC$. The reciprocal $(b-a)/(c-a)$ turns the other way, so its angle is $-\theta$ and its modulus is $AB/AC$. The numbers $\theta$ and $\theta+360^\circ$ give the same quotient, so the angle is determined up to full turns.

{{item:c-order}}

### Four tests

A nonzero complex number $w$ is real exactly when $w=\bar w$, and purely imaginary exactly when $w=-\bar w$. Reading those two conditions through {{ref:quotient}} gives the tests used for the rest of the chapter.

:::theorem tests | Parallel, perpendicular and concyclic tests | quotient tests
Let $A\ne B$ and $C\ne D$, and let $w=\dfrac{d-c}{b-a}$.
- Lines $AB$ and $CD$ are parallel or equal exactly when $w$ is real.
- Lines $AB$ and $CD$ are perpendicular exactly when $w$ is purely imaginary.
- Rays $AB$ and $CD$ point the same way exactly when $w$ is a positive real number.
- Four distinct points $A$, $B$, $C$, $D$ lie on one circle or one line exactly when $\frac{c-a}{b-a}\cdot\frac{b-d}{c-d}$ is real.
:::

The first three tests need both displacements to be nonzero. If $C=D$ then $w=0$, which is real and also purely imaginary, but $CD$ is not a line. The last test is the inscribed angle theorem: the two factors carry the angles $BAC$ and $CDB$, and the product is real exactly when $\angle BAC$ and $\angle BDC$ agree as directed angles between lines (G3.1.1), which is the condition for $A$ and $D$ to see $BC$ from one circle.

{{item:c-zero}}

{{item:e-aime19}}

### Where to put the origin

Every test above uses only differences and quotients, so they hold for any origin and any scale. The origin is ours to choose, and three choices recur.

1. A vertex, when the problem turns about it. With $A=0$ a turn about $A$ is a single multiplication, as in the opening.
2. The midpoint of a segment, when the problem compares the two endpoints. With $a=-m$ and $b=m$, the difference $PA^2-PB^2=4\operatorname{Re}(p\bar m)$ is linear in $p$.
3. The center of a circle, when several points lie on it. After scaling, the circle is $|z|=1$, so $\bar a=1/a$ for each point on it. Lengths are then measured in radii, and a length must be multiplied by $R$ before it is reported.

{{fig:origins}}

{{ref:fig:origins}} shows the three choices. The third gets its own section.

{{item:c-origin}}

{{item:e-aime13}}

### Practice

{{item:p-square}}

{{item:p-cmimc16}}

{{item:p-concyc}}

{{item:p-aime14ii}}

{{item:p-aime14i}}`
    },
    "G3.8.2": {
      body: String.raw`A circle is a modulus condition, $|z-c|=r$. Squaring it and writing $|w|^2=w\bar w$ turns it into an equation in $z$ and $\bar z$. Lines have equations of the same shape. Once the circle is the unit circle, its own points satisfy $\bar z=1/z$, and the equation of a chord comes out in a form that is easy to intersect.

### Circles and lines

:::theorem circle-line | Circles and lines in z and its conjugate | circle equation
Every circle has an equation
$$z\bar z+\bar\beta z+\beta\bar z+\gamma=0,$$
with $\gamma$ real and $|\beta|^2>\gamma$. Its center is $-\beta$ and its radius is $\sqrt{|\beta|^2-\gamma}$. Every line has an equation
$$\bar\beta z+\beta\bar z+\gamma=0,$$
with $\beta\ne0$ and $\gamma$ real, and $\beta$ is perpendicular to the line.
:::

For the circle, expand $(z-c)(\bar z-\bar c)=r^2$ and set $\beta=-c$. For the line, $\bar\beta z+\beta\bar z=2\operatorname{Re}(\bar\beta z)$ is twice the dot product of $\beta$ with $z$, so the equation says that this dot product is constant. A modulus condition such as $|z-p|=|z-q|$ is a line, because the $z\bar z$ terms cancel when both sides are squared.

{{item:e-aime25}}

### Chords and tangents of the unit circle

Scale and move so that the circle is $|z|=1$. For a point $a$ on it, $a\bar a=1$, so $\bar a=1/a$. This replaces the conjugate of a point on the circle, and of nothing else.

:::theorem chord | Chords and tangents of the unit circle | chord equation
Let $a$ and $b$ be distinct points with $|a|=|b|=1$. The line through them is
$$z+ab\,\bar z=a+b.$$
The tangent at $a$ is $z+a^2\bar z=2a$.
:::

By {{ref:tests}}, $z$ is on line $AB$ when $(z-a)/(b-a)$ equals its conjugate:
$$\frac{z-a}{b-a}=\frac{\bar z-\bar a}{\bar b-\bar a}.$$
Here $\bar b-\bar a=\frac1b-\frac1a=\frac{a-b}{ab}$, so the right side is $-ab(\bar z-\bar a)/(b-a)$. Multiply by $b-a$ and use $ab\bar a=b$ to get $z-a=-ab\bar z+b$, which is the chord equation. The tangent needs its own argument, because the chord argument divided by $b-a$. The tangent at $a$ is perpendicular to the radius, so $(z-a)/a$ is purely imaginary:
$$\frac{z-a}a=-\frac{\bar z-\bar a}{\bar a}=-a\Bigl(\bar z-\frac1a\Bigr).$$
Multiplying by $a$ gives $z+a^2\bar z=2a$. It agrees with the chord equation at $b=a$, as it should.

{{fig:chord}}

In {{ref:fig:chord}} the point $p$ is on the chord but not on the circle. Its conjugate is not $1/p$, and the chord equation is what relates $p$ to $\bar p$.

{{item:c-conj}}

### Where two chords meet

Two chord equations are a linear system in $z$ and $\bar z$. Eliminate $\bar z$.

:::theorem meet | Where two chords meet | chord intersection
Let $a$, $b$, $c$, $d$ be on the unit circle, with $a\ne b$ and $c\ne d$. If $ab\ne cd$, the lines $AB$ and $CD$ meet at
$$z=\frac{ab(c+d)-cd(a+b)}{ab-cd}.$$
If $ab=cd$, the lines are parallel or equal. The tangents at distinct points $a$ and $b$ with $a\ne-b$ meet at $\dfrac{2ab}{a+b}$.
:::

Multiply the equation of $AB$ by $cd$ and the equation of $CD$ by $ab$, and subtract. The $\bar z$ terms cancel and leave
$$(ab-cd)\,z=ab(c+d)-cd(a+b).$$
If $ab=cd$ the left side is $0$ for every $z$. The system then has no solution, when the right side is nonzero and the lines are parallel, or a whole line of solutions, when the chords lie on one line. For the tangents, put $c=d=b$ and $a$ in place of both $a$ and $b$: $(a^2-b^2)z=2a^2b-2ab^2$, and dividing by $a^2-b^2=(a-b)(a+b)$ gives $2ab/(a+b)$.

{{item:e-chord}}

{{item:c-par}}

The four tests also find circles. A condition saying that a quotient is real puts a point on the circle through three others, and the problem then becomes one about that circle.

{{item:e-aime17}}

### Practice

{{item:p-meet}}

{{item:p-tan}}

{{item:p-smt23}}

{{item:p-aime92}}`
    },
    "G3.8.3": {
      body: String.raw`With the circumcircle at $|z|=1$, the reflection in a side and the orthocenter both have short formulas. Each formula is derived from a property that determines the point, and each is checked on a point we can locate another way.

### Reflecting in a chord

:::theorem reflect | Reflection in a chord | reflection formula
Let $a$ and $b$ be distinct points of the unit circle. The reflection of $z$ in line $AB$ is
$$a+b-ab\,\bar z,$$
and the foot of the perpendicular from $z$ to $AB$ is $\tfrac12\bigl(z+a+b-ab\,\bar z\bigr)$.
:::

The map $z\mapsto a+b-ab\bar z$ conjugates and then multiplies by a number of modulus $1$, so it keeps distances and reverses orientation. A point $z$ is fixed exactly when $z+ab\bar z=a+b$, that is, when $z$ is on the chord ({{ref:chord}}). A distance-keeping map that reverses orientation and fixes every point of a line is the reflection in that line: it fixes the chord and reverses its normal. The foot is the midpoint of $z$ and its reflection.

Test the formula on a point off the circle. The reflection of the center $0$ is $a+b$. The midpoint of $0$ and $a+b$ is the midpoint of the chord, and $a+b$ is perpendicular to $b-a$ because $(a+b)/(b-a)$ is purely imaginary. So the formula passes. Notice that $\bar z$ was used, not $1/z$. For $z=0$ there is no $1/z$, and for any point off the circle $1/z$ is a different number.

{{item:c-off}}

### The orthocenter

:::theorem orth | The orthocenter and the nine-point center | orthocenter formula
Let $a$, $b$, $c$ be distinct points of the unit circle, so that the circumcenter of $ABC$ is $0$. Then
- the orthocenter is $h=a+b+c$;
- the nine-point center is $\tfrac12(a+b+c)$;
- the reflection of $H$ in line $BC$ is $-bc/a$, which lies on the circumcircle.
:::

Check that $h=a+b+c$ lies on two altitudes. Here $h-a=b+c$, and
$$\overline{\Bigl(\frac{b+c}{b-c}\Bigr)}=\frac{1/b+1/c}{1/b-1/c}=\frac{c+b}{c-b}=-\frac{b+c}{b-c},$$
so $(h-a)/(c-b)$ is purely imaginary and $AH\perp BC$ by {{ref:tests}}. The same computation with the letters moved shows $BH\perp CA$. Two altitudes meet in one point, so that point is $h$. The nine-point center is the midpoint of $OH$, because the dilation at $H$ with factor $\tfrac12$ takes the circumcircle to the nine-point circle (G3.2.3). For the reflection, use {{ref:reflect}} with $\bar h=\tfrac1a+\tfrac1b+\tfrac1c$:
$$b+c-bc\,\bar h=b+c-\frac{bc}a-c-b=-\frac{bc}a.$$
Its modulus is $1$, which recovers the Geometry II fact that the reflection of $H$ in a side is on the circumcircle.

{{fig:orth}}

In {{ref:fig:orth}} the point $D=-bc/a$ is where the altitude from $A$ meets the circle again, and $BC$ cuts $HD$ in half.

### Back to the original scale

The unit circle is a choice of scale. If the circumradius is $R$, divide every coordinate by $R$, compute, and multiply each length by $R$ at the end. For instance, with $AB$, $BC$, $CA$ measured at radius $1$,
$$|a-b|^2=2-(a\bar b+\bar ab),$$
so
$$\begin{aligned}|a+b+c|^2&=3+\sum(a\bar b+\bar ab)\\&=9-(AB^2+BC^2+CA^2).\end{aligned}$$
At radius $R$ this is $OH^2=9R^2-(AB^2+BC^2+CA^2)$, the formula G3.2.3 found with vectors.

{{item:e-cmimc16}}

{{item:e-pumac19}}

### Points off the circle

The point where two chords cross is usually off the circle. It satisfies both chord equations, and its conjugate is whatever those equations say, not its reciprocal.

{{item:e-off}}

### Practice

{{item:p-nine}}

{{item:p-second}}

{{item:p-chmmc21}}

{{item:p-pumac15}}`
    },
    "G3.8.4": {
      body: String.raw`G3.4 found spiral centers with circles and composed similarities by tracking angles and ratios. Complex numbers turn each of those constructions into a formula. The formulas do not replace the pictures. They are a way to compute an answer that the picture has already explained.

### Two kinds of similarity

:::theorem similarity | Similarities as formulas | complex similarity
For a nonzero complex number $u$ and any $v$, the map $z\mapsto uz+v$ is a direct similarity with ratio $|u|$ that turns by $\arg u$, and $z\mapsto u\bar z+v$ is an indirect similarity with ratio $|u|$. Every similarity of the plane has one of these two forms.

If $a\ne b$, exactly one direct similarity sends $a$ to $a'$ and $b$ to $b'$. Its multiplier is
$$u=\frac{b'-a'}{b-a}.$$
A direct similarity with $u\ne1$ fixes exactly one point, $v/(1-u)$. With $u=1$ it is a translation.
:::

A direct similarity multiplies every displacement by the same ratio and turns it by the same angle (G3.4.1), so $f(z)-f(a)=u(z-a)$ for one fixed $u$, which is the first form. An indirect similarity followed by $z\mapsto\bar z$ is direct, which gives the second form. Putting $z=b$ in $f(z)-f(a)=u(z-a)$ recovers $u$ from the two ordered displacements, and solving $z=uz+v$ gives the fixed point.

For the spiral similarity taking $A$ to $C$ and $B$ to $D$, put $u=(d-c)/(b-a)$ and $v=c-ua$. The center is
$$s=\frac{v}{1-u}=\frac{ad-bc}{a+d-b-c}.$$
The denominator is zero exactly when $d-c=b-a$. Then $u=1$, the map is the translation by $c-a$, and there is no center. This is the translation exception of G3.4.3. In {{ref:fig:spiral}} the center $s$ sees $AB$ and $CD$ as similar figures, so triangles $SAB$ and $SCD$ are similar.

{{fig:spiral}}

{{item:e-center}}

{{item:c-trans}}

### Choosing by side

To put a triangle $ABC$ on a given base $AB$ with the shape of a model triangle $PQR$, with $A$, $B$, $C$ matching $P$, $Q$, $R$ in that order, there are two answers:
$$c_1=a+(b-a)\,\frac{r-p}{q-p},\qquad c_2=a+(b-a)\,\overline{\Bigl(\frac{r-p}{q-p}\Bigr)}.$$
The first uses the direct similarity and the second the indirect one. They are mirror images in line $AB$, so a problem that says on which side of $AB$ the triangle lies chooses between them. The sign of the imaginary part of $(c-a)/(b-a)$ tells the side: positive means $C$ is to the left of ray $AB$. After choosing, check one more length or angle of the triangle you built against the model.

{{item:e-side}}

### Composition

Composing two direct maps multiplies their multipliers: $u'(uz+v)+v'=u'u\,z+(u'v+v')$. This is the rule of G3.4.4 that ratios multiply and angles add. Two indirect maps compose to a direct one, because the two conjugations cancel:
$$u'\,\overline{(u\bar z+v)}+v'=u'\bar u\,z+(u'\bar v+v').$$
For instance, the reflection in the real axis is $z\mapsto\bar z$, and the reflection in the line $y=x$ is $z\mapsto i\bar z$. Doing the first and then the second gives $z\mapsto iz$, a quarter turn about $0$. The lines meet at $45^\circ$, and G3.4 predicts a turn through twice that angle.

{{item:c-compose}}

{{item:e-amc25}}

{{item:e-pumac23}}

### Practice

{{item:p-side}}

{{item:p-lehigh07}}

{{item:p-compose}}`
    },
    "G3.8.5": {
      body: String.raw`Place a regular $n$-gon on the unit circle with vertices $1,\zeta,\zeta^2,\dots,\zeta^{n-1}$, where $\zeta=e^{2\pi i/n}$. A sum over the vertices is then a sum of powers of $\zeta$, and most such sums are zero. The work in this section is to predict which terms survive before expanding anything.

### Sums over the vertices

:::theorem cancel | Cancellation over the vertices | roots of unity cancellation
Let $\zeta=e^{2\pi i/n}$ and let $m$ be an integer. Then
$$\sum_{k=0}^{n-1}\zeta^{mk}=\begin{cases}n,&n\mid m,\\0,&\text{otherwise.}\end{cases}$$
Consequently, for weights $w_k$ on the vertices $v_k=\zeta^k$ and any point $p$,
$$\sum_k w_k|p-v_k|^2=W(|p|^2+1)-2\operatorname{Re}\bigl(\bar p\,S\bigr),$$
where $W=\sum w_k$ and $S=\sum w_kv_k$.
:::

The first statement is A2.20.4. For the second, expand $|p-v_k|^2=|p|^2+1-(\bar pv_k+p\bar v_k)$ and add with the weights. The only term that depends on the direction of $p$ is $-2\operatorname{Re}(\bar pS)$, and $S$ is a weighted sum of vertices. With equal weights, $S=0$ by the first statement, so
$$\sum_k|p-v_k|^2=n\bigl(|p|^2+1\bigr)$$
for every point $p$. At radius $R$ this reads $n(OP^2+R^2)$.

{{fig:weights}}

Unequal weights leave a linear term, and it can be predicted from $S$ alone. On the square $1,i,-1,-i$, the alternating weights $1,-1,1,-1$ give $W=0$ and $S=1-i-1+i=0$, so
$$PA^2-PB^2+PC^2-PD^2=0$$
for every $P$, as in {{ref:fig:weights}}. Doubling one vertex instead, with weights $2,-1,0,-1$, gives $W=0$ and $S=2$, so
$$2PA^2-PB^2-PD^2=-4\operatorname{Re}p.$$
The answer depends only on how far $P$ is along $OA$.

{{item:c-predict}}

{{item:e-flag}}

{{item:e-gimy26}}

### Steps and visits

Walking around the polygon with a step of $s$ vertices visits $\zeta^0,\zeta^s,\zeta^{2s},\dots$. If $\gcd(s,n)=d$, then $\zeta^s$ is a primitive $(n/d)$-th root of unity, so the walk closes after $n/d$ steps. In $n$ steps it traces a regular $(n/d)$-gon $d$ times. A sum taken over the $n$ steps counts each vertex $d$ times, while a sum over distinct vertices counts each once. Decide which of the two a problem means before using {{ref:cancel}}.

{{item:c-step}}

Squares of chord lengths behave in the same way. For two vertices, $|v_j-v_k|^2=2-\zeta^{j-k}-\zeta^{k-j}$, so a sum of squared chords is again a sum of powers of $\zeta$. Fourth powers need $\zeta^{\pm2(j-k)}$ as well, which also cancel once $n\ge3$.

{{item:e-amc22}}

### Products over the vertices

:::theorem product | Products of distances to the vertices | distance product
For every complex number $z$,
$$z^n-1=\prod_{k=0}^{n-1}\bigl(z-\zeta^k\bigr).$$
So $\prod_k|p-\zeta^k|=|p^n-1|$ for every point $p$, and
$$\prod_{k=1}^{n-1}\bigl|1-\zeta^k\bigr|=n.$$
:::

The $n$ numbers $\zeta^k$ are the $n$ roots of $z^n-1$, which gives the factorization. Divide by $z-1$ to get $1+z+\dots+z^{n-1}=\prod_{k\ge1}(z-\zeta^k)$, and put $z=1$. So the $n-1$ chords from one vertex of a regular $n$-gon in the unit circle have product $n$.

### Practice

{{item:p-fourth}}

{{item:p-bmt25}}

{{item:p-amc11}}

{{item:p-hmmt18}}`
    },
    "G3.8.6": {
      body: String.raw`The circle in a problem is not always best placed at the origin. {{ref:e-pairA}} and {{ref:e-pairB}} have the same givens and different targets. The target decides the origin, and one of the two is shorter without complex numbers at all.

### Same picture, two targets

{{item:e-pairA}}

{{item:e-pairB}}

In the first problem the unknown point is on the circle, so the center origin makes $|p|^2$ a constant, and only one conjugate term remains. In the second the unknown point is on the chord, and the midpoint origin turns $PA\cdot PB$ into a difference of squares. A third origin, at $A$, would leave a constant and a linear term in each problem, and neither would simplify.

Reading the answer back also takes care. Each problem fixed the picture by placing the circle above the chord, or $B$ to the right of $A$. The other placements are reflections of this one, so lengths and areas do not change. A directed angle or a signed coordinate would change sign, and if the problem asks for one, each placement has to be checked.

### When the plane is better

The second problem is the power of a point (G3.3.4) in disguise: $PA\cdot PB=OP^2-R^2=49-25$. The complex computation is a proof of that fact, but in a contest the synthetic line is quicker. Complex numbers do best when the target is a length or an angle built from turns and circles, and least well when a classical theorem already names the target.

{{item:c-route}}

### Practice

{{item:p-diff}}

{{item:p-smt11}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

- A quotient of two displacements carries a ratio and an angle, and it gives tests for parallel and perpendicular lines, equal rays and concyclic points. The displacements must be nonzero ({{ref:quotient}}, {{ref:tests}}).
- A circle or line has an equation in $z$ and $\bar z$. On the unit circle $\bar a=1/a$ holds for points of the circle only, and the chord through $a$ and $b$ is $z+ab\bar z=a+b$ ({{ref:circle-line}}, {{ref:chord}}).
- Two chords meet where $(ab-cd)z=ab(c+d)-cd(a+b)$. When $ab=cd$ they are parallel or equal. Tangents at $a$ and $b$ meet at $2ab/(a+b)$ ({{ref:meet}}).
- Reflection in a chord is $z\mapsto a+b-ab\bar z$. With the circumcenter at $0$, the orthocenter is $a+b+c$, the nine-point center is half of it, and the reflection of $H$ in $BC$ is $-bc/a$ ({{ref:reflect}}, {{ref:orth}}).
- Every similarity is $uz+v$ or $u\bar z+v$. The spiral center taking $A,B$ to $C,D$ is $(ad-bc)/(a+d-b-c)$ unless the map is a translation ({{ref:similarity}}).
- Over the vertices of a regular polygon, a weighted sum of squared distances keeps one linear term, $-2\operatorname{Re}(\bar pS)$, and products of distances come from $z^n-1$ ({{ref:cancel}}, {{ref:product}}).

### Signals to look for

- Squares or equilateral triangles erected on sides: put the shared vertex at $0$ and multiply by $\pm i$ or $e^{\pm i\pi/3}$.
- Several points on one circle, with the orthocenter or reflections in sides: use the unit circle.
- A right angle or a concyclic condition stated as a ratio: apply a quotient test.
- Sums or products over equally spaced points: write the vertices as powers of $\zeta$ and find what survives before expanding.
- A difference of squared distances, or a product along a line: put the origin at a midpoint.
- A named theorem gives the target in one step: use it, and save the complex numbers for a harder target.

### Where this goes next

G3.9 uses inversion, which turns circles through a point into lines, for configurations that stay crowded under every choice of origin. G3.10 returns to the rotation argument of Section 6 when it minimizes sums of distances. G3.12 mixes the complex, barycentric and synthetic methods.

### Reference cards

- [[complex-bash]] Choosing coordinates in the complex plane.
- [[complex-basics]] Arithmetic and conjugates.
- [[complex-modulus-argument]] Modulus, argument and polar form.
- [[roots-of-unity]] The vertices of a regular polygon as powers of one number.
- [[roots-unity-distance-product]] Products of distances to the vertices.
- [[spiral-similarity]] Centers and correspondences of spiral similarities.
- [[orthocenter-properties]] Reflections of the orthocenter.
- [[nine-point-circle]] The circle through the midpoints and feet.
- [[point-in-equilateral]] Rotating a point inside an equilateral triangle.
- [[squares-on-triangle-flanks]] Squares erected on two sides of a triangle.`
  },
  items: {
    "c-open": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`How does segment $EG$ in the figure compare with the median $AM$?`,
      choices: [String.raw`$EG=AM$, and $EG\parallel AM$.`, String.raw`$EG=2AM$, and $EG\perp AM$.`, String.raw`$EG=2AM$, and $EG\parallel AM$.`, String.raw`It depends on the angle at $A$.`],
      solution: String.raw`$EG=2AM$ and $EG\perp AM$, for every triangle. With $A=0$, the outward squares give $e=-ib$ and $g=ic$, so $g-e=i(b+c)=2i\cdot m$. Multiplying by $2i$ doubles a length and turns it through a right angle.`
    },
    "c-order": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`Take $A=0$, $B=2$ and $C=1+i$, so that $\dfrac{c-a}{b-a}=\dfrac{1+i}2$, with modulus $\tfrac{\sqrt2}2$ and angle $45^\circ$. What are the modulus and angle of $\dfrac{b-a}{c-a}$?`,
      choices: [String.raw`Modulus $\tfrac{\sqrt2}2$, angle $45^\circ$.`, String.raw`Modulus $\sqrt2$, angle $-45^\circ$.`, String.raw`Modulus $\sqrt2$, angle $45^\circ$.`, String.raw`Modulus $\tfrac{\sqrt2}2$, angle $-45^\circ$.`],
      solution: String.raw`Modulus $\sqrt2$ and angle $-45^\circ$. Directly, $\dfrac2{1+i}=1-i$. In general the reciprocal inverts the modulus and negates the angle: it compares $AB$ with $AC$ and turns ray $AC$ back onto ray $AB$.`
    },
    "c-zero": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`To test whether $AB\perp CD$, a student computes $\dfrac{d-c}{b-a}$ and gets $0$. What follows?`,
      choices: [String.raw`$AB\perp CD$, because $0$ is purely imaginary.`, String.raw`$AB\parallel CD$, because $0$ is real.`, String.raw`$C=D$, so there is no line $CD$ and the test says nothing.`, String.raw`$A=B$.`],
      solution: String.raw`The quotient is $0$ exactly when $d=c$. Then $CD$ is not a line, and {{ref:tests}} does not apply. The number $0$ passes both the real and the purely imaginary test, which is why the tests require nonzero displacements.`
    },
    "c-origin": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`Points $A$, $B$, $C$ lie on a circle with center $O$ and radius $R$, and $P$ is any point. Which origin makes $PA^2+PB^2+PC^2$ simplest to write?`,
      choices: [String.raw`$A$`, String.raw`The midpoint of $AB$`, String.raw`$O$`, String.raw`The midpoint of $OP$`],
      solution: String.raw`The center $O$. Then $|a|=|b|=|c|=R$, and
$$\sum|p-a|^2=3|p|^2+3R^2-2\operatorname{Re}\bigl(\bar p(a+b+c)\bigr).$$
Only one term depends on the direction of $p$, and it involves $a+b+c$, which Section 3 identifies as the orthocenter.`
    },
    "e-aime19": {
      kind: "example",
      slug: "2019-aime-i-12",
      title: String.raw`A right angle as a purely imaginary quotient`,
      solution: String.raw`Write $w=f(z)$. The right angle at $w$ says, by {{ref:tests}}, that
$$\frac{f(w)-w}{z-w}$$
is purely imaginary. Factor both displacements:
$$w-z=z^2-20z=z(z-20),$$
$$f(w)-w=w(w-20)=z(z-19)(z-20)(z+1).$$
The triangle needs distinct vertices, so $z\ne0$ and $z\ne20$, and we may cancel:
$$\frac{f(w)-w}{z-w}=-(z-19)(z+1).$$
With $z=x+11i$,
$$(z-19)(z+1)=z^2-18z-19,$$
whose real part is $x^2-121-18x-19$. Setting it to $0$ gives $x^2-18x-140=0$, so $x=9+\sqrt{221}$. Hence $m+n=9+221=\boxed{230}$.`
    },
    "e-aime13": {
      kind: "example",
      slug: "2013-aime-ii-4",
      title: String.raw`An equilateral triangle by one turn`,
      solution: String.raw`Turn $B$ about $A$ through $60^\circ$ in either direction:
$$c=a+(b-a)e^{\pm i\pi/3},\qquad b-a=1+2\sqrt3\,i.$$
The counterclockwise turn gives
$$(1+2\sqrt3\,i)\Bigl(\tfrac12+\tfrac{\sqrt3}2i\Bigr)=-\tfrac52+\tfrac{3\sqrt3}2i,$$
which puts $C$ at $-\tfrac32+\dots$, outside the first quadrant. The clockwise turn gives
$$(1+2\sqrt3\,i)\Bigl(\tfrac12-\tfrac{\sqrt3}2i\Bigr)=\tfrac72+\tfrac{\sqrt3}2i,$$
so $c=\tfrac92+\tfrac{\sqrt3}2i$ ({{ref:fig:aime13}}). The center is the average of the vertices:
$$p=\tfrac13\Bigl(1+2+\tfrac92+\bigl(2\sqrt3+\tfrac{\sqrt3}2\bigr)i\Bigr)=\tfrac52+\tfrac{5\sqrt3}6i.$$
So $xy=\tfrac{25\sqrt3}{12}$ and $p+q+r=25+3+12=\boxed{40}$.

{{fig:aime13}}`
    },
    "p-square": {
      kind: "practice",
      answer: "3sqrt(5)",
      problem: String.raw`Square $ABCD$ has its vertices in counterclockwise order, with $A=1+2i$ and $B=4+3i$. Find the distance from the origin to $C$.`,
      hints: [String.raw`Turning the displacement $b-a$ counterclockwise through $90^\circ$ gives $c-b$.`],
      solution: String.raw`Counterclockwise order means that $BC$ is $AB$ turned through $+90^\circ$, so
$$c=b+i(b-a)=4+3i+i(3+i)=3+6i.$$
Then $|c|=\sqrt{9+36}=\boxed{3\sqrt5}$. Similarly $d=a+i(b-a)=5i$ ({{ref:fig:square}}).

{{fig:square}}`
    },
    "p-cmimc16": {
      kind: "practice",
      slug: "2016-cmimc-algebra-6",
      answer: "4032",
      hints: [String.raw`Dividing every vertex by $\omega$ is a similarity about $0$, so $1$, $\omega$ and $\lambda$ also form an equilateral triangle.`, String.raw`Two vertices, $1$ and $\lambda$, are on the real axis. Where can the third be?`],
      solution: String.raw`Dividing by $\omega$ multiplies every displacement by $1/\omega$, so $1$, $\omega$, $\lambda$ form an equilateral triangle ({{ref:fig:cmimc16}}). Its side $1\lambda$ is on the real axis, so $\omega$ is the apex:
$$\omega=\frac{1+\lambda}2\pm\frac{\sqrt3}2(\lambda-1)\,i.$$
Now $|\omega|=2016$ gives
$$\frac{(1+\lambda)^2+3(\lambda-1)^2}4=2016^2,$$
that is, $\lambda^2-\lambda+1=2016^2$. The root larger than $1$ is
$$\lambda=\frac{1+\sqrt{4\cdot2016^2-3}}2=\frac{1+\sqrt{16257021}}2,$$
and $16257021$ is squarefree. So $a+b+c=16257024=4032^2$, and the answer is $\boxed{4032}$.

{{fig:cmimc16}}`
    },
    "p-concyc": {
      kind: "practice",
      answer: "4",
      problem: String.raw`The points $0$, $6$ and $2+4i$ lie on a circle. Find the real number $x\ne2$ for which $x+4i$ lies on the same circle.`,
      hints: [String.raw`Use the concyclic test in {{ref:tests}} with $a=0$, $b=6$, $c=2+4i$, $d=x+4i$.`],
      solution: String.raw`By {{ref:tests}} the four points are concyclic exactly when
$$\frac{c-a}{b-a}\cdot\frac{b-d}{c-d}=\frac{2+4i}6\cdot\frac{6-x-4i}{2-x}$$
is real. The second denominator is real, so we need
$$\begin{aligned}&(2+4i)(6-x-4i)\\&=2(6-x)+16+\bigl(4(6-x)-8\bigr)i\end{aligned}$$
to be real: $16-4x=0$, so $x=\boxed{4}$ ({{ref:fig:concyc}}). Check: the circle through $0$, $6$, $2+4i$ has center $3+i$ and radius $\sqrt{10}$, and $4+4i$ is $\sqrt{1+9}$ from the center.

{{fig:concyc}}`
    },
    "p-aime14ii": {
      kind: "practice",
      slug: "2014-aime-ii-10",
      answer: "147",
      hints: [String.raw`Clear denominators. The condition becomes a quadratic in $w/z$.`],
      solution: String.raw`Multiplying $\frac1{z+w}=\frac1z+\frac1w$ by $zw(z+w)$ gives $zw=(z+w)^2$, that is,
$$z^2+zw+w^2=0.$$
So $w/z$ is a primitive cube root of unity, $w=z\omega$ or $w=z\omega^2$ with $\omega=e^{2\pi i/3}$. The polygon is the triangle $z$, $z\omega$, $z\omega^2$: each vertex is the previous one turned by $120^\circ$ about $0$, so it is equilateral with circumradius $2014$ ({{ref:fig:aime14ii}}). Its area is $\tfrac{3\sqrt3}4\cdot2014^2$, so
$$n=3\cdot1007^2=3042147,$$
and the remainder is $\boxed{147}$.

{{fig:aime14ii}}`
    },
    "p-aime14i": {
      kind: "practice",
      slug: "2014-aime-i-7",
      answer: "100",
      hints: [String.raw`Write $\frac{w-z}z=\frac wz-1$. Where can $\frac wz$ be?`, String.raw`The angle from the origin to a point on a small circle is largest along a tangent.`],
      solution: String.raw`Let $u=w/z$. Then $|u|=\tfrac1{10}$, and $\frac{w-z}z=u-1$ ranges over the circle of radius $\tfrac1{10}$ centered at $-1$ ({{ref:fig:aime14i}}). The angle $\theta$ is the angle of a point on this circle as seen from $0$, measured from the positive real axis. Its tangent is $0$ at the two points on the real axis and largest in absolute value where the ray from $0$ is tangent to the circle. There the right triangle has hypotenuse $1$ and opposite side $\tfrac1{10}$, so
$$\tan^2\theta=\frac{1/100}{99/100}=\frac1{99},$$
and $p+q=\boxed{100}$.

{{fig:aime14i}}`
    },
    "e-aime25": {
      kind: "example",
      slug: "2025-aime-i-8",
      title: String.raw`A circle and a perpendicular bisector`,
      solution: String.raw`The first equation is the circle with center $25+20i$ and radius $5$. The second says $z$ is equally far from $4+k$ and $k+3i$, so by {{ref:circle-line}} it is a line: the perpendicular bisector of those two points. Exactly one solution means the line is tangent to the circle ({{ref:fig:aime25}}).

The midpoint is $(k+2)+\tfrac32i$ and the segment has direction $-4+3i$, so the bisector is
$$-4\bigl(x-k-2\bigr)+3\Bigl(y-\tfrac32\Bigr)=0,$$
or $8x-6y=8k+7$. Its distance from $(25,20)$ must be $5$:
$$\frac{|200-120-8k-7|}{10}=5,\qquad |73-8k|=50.$$
So $k=\tfrac{23}8$ or $k=\tfrac{123}8$, with sum $\tfrac{73}4$, and $m+n=\boxed{77}$.

{{fig:aime25}}`
    },
    "c-conj": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`Points $a$ and $b$ are on the unit circle, and $p$ is a point of chord $AB$ strictly between $A$ and $B$. Which equation is always true?`,
      choices: [String.raw`$\bar p=1/p$`, String.raw`$\bar a=1/a$`, String.raw`$|p|=1$`, String.raw`$\overline{a+b}=1/(a+b)$`],
      solution: String.raw`Only $\bar a=1/a$, because $a$ is on the circle. A point strictly inside a chord is inside the circle, so $|p|<1$ and $\bar p\ne1/p$. Also $\overline{a+b}=\tfrac1a+\tfrac1b=\tfrac{a+b}{ab}$, which is $1/(a+b)$ only if $|a+b|=1$. For $p$, the chord equation gives $\bar p=(a+b-p)/(ab)$.`
    },
    "e-chord": {
      kind: "example",
      title: String.raw`Two crossings from one formula`,
      problem: String.raw`On the unit circle take $a=1$, $b=i$, $c=-1$ and $d=\tfrac35-\tfrac45i$. Find where line $AC$ meets line $BD$, and where line $AB$ meets line $CD$.

{{fig:chord2}}`,
      solution: String.raw`For $AC$ and $BD$, use {{ref:meet}} with the pairs $(a,c)$ and $(b,d)$. Here $ac=-1$, $a+c=0$, and
$$bd=\tfrac45+\tfrac35i,\qquad b+d=\tfrac35+\tfrac15i.$$
So
$$z=\frac{ac(b+d)-bd(a+c)}{ac-bd}=\frac{-(b+d)}{-1-bd}=\frac{\tfrac35+\tfrac15i}{\tfrac95+\tfrac35i}=\frac13.$$
For $AB$ and $CD$, $ab=i$, $a+b=1+i$, $cd=-\tfrac35+\tfrac45i$ and $c+d=-\tfrac25-\tfrac45i$. Then
$$ab(c+d)-cd(a+b)=\tfrac{11}5-\tfrac35i,$$
$$ab-cd=\tfrac35+\tfrac15i,$$
and the quotient is $3-2i$. The first crossing is inside the circle and the second is outside ({{ref:fig:chord2}}); the formula does not care. A check on the second: $AB$ is the line $x+y=1$, and $3-2$ is $1$.`
    },
    "c-par": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`Points $a$, $b$, $c$, $d$ on the unit circle satisfy $a\ne b$, $c\ne d$ and $ab=cd$. What can you conclude about lines $AB$ and $CD$?`,
      choices: [String.raw`They meet at $0$.`, String.raw`They are parallel or equal.`, String.raw`They are perpendicular.`, String.raw`They meet on the circle.`],
      solution: String.raw`They are parallel or equal. The conjugate of $(b-a)/(d-c)$ is
$$\frac{1/b-1/a}{1/d-1/c}=\frac{(a-b)\,cd}{(c-d)\,ab},$$
which equals $(b-a)/(d-c)$ when $ab=cd$. So the quotient is real, and {{ref:tests}} gives parallel or equal lines. This is the zero determinant in {{ref:meet}}.`
    },
    "e-aime17": {
      kind: "example",
      slug: "2017-aime-i-10",
      title: String.raw`A real cross ratio is a circle`,
      solution: String.raw`The expression is the one in the concyclic test of {{ref:tests}} with $a=z_1$, $b=z_2$, $c=z_3$, $d=z$. The three given points are not collinear, so the condition says that $z$ lies on the circle through $z_1$, $z_2$, $z_3$. The point of that circle with the greatest imaginary part is directly above its center ({{ref:fig:aime17}}).

The center is on the perpendicular bisector of $z_1z_2$, which is the line $y=61$. It is also on the perpendicular bisector of $z_2z_3$, which passes through the midpoint $(48,69)$ with slope $-1$. At $y=61$ that line has $x=56$. So the center is $56+61i$, and the real part of $z$ is $\boxed{56}$. This top point is not $z_2$ or $z_3$, so the expression is defined there.

{{fig:aime17}}`
    },
    "p-meet": {
      kind: "practice",
      answer: "17/5",
      problem: String.raw`On the unit circle take $a=\tfrac35+\tfrac45i$, $b=-\tfrac35+\tfrac45i$, $c=1$ and $d=-\tfrac45-\tfrac35i$. Lines $AB$ and $CD$ meet at $P$. Find the real part of $p$.

{{fig:meet}}`,
      hints: [String.raw`Compute $ab$ first. It is a very simple number.`],
      solution: String.raw`Here $ab=-\tfrac{9+16}{25}=-1$ and $cd=-\tfrac45-\tfrac35i$. Also $a+b=\tfrac85i$ and $c+d=\tfrac15-\tfrac35i$. By {{ref:meet}},
$$p=\frac{ab(c+d)-cd(a+b)}{ab-cd}=\frac{-\tfrac{29}{25}+\tfrac{47}{25}i}{-\tfrac15+\tfrac35i}.$$
Multiplying top and bottom by $-1-3i$ gives $p=\tfrac{17}5+\tfrac45i$, so the real part is $\boxed{\tfrac{17}5}$. Check: $AB$ is the horizontal line $y=\tfrac45$, and $CD$ is the line $y=\tfrac13(x-1)$, which reaches height $\tfrac45$ at $x=\tfrac{17}5$ ({{ref:fig:meet}}).`
    },
    "p-tan": {
      kind: "practice",
      answer: "1/2",
      problem: String.raw`On the unit circle let $A=1$ and $B=\tfrac35+\tfrac45i$. The tangents at $A$ and $B$ meet at $T$. Find $AT$.

{{fig:tan}}`,
      hints: [String.raw`The tangents at $a$ and $b$ meet at $2ab/(a+b)$.`],
      solution: String.raw`By {{ref:meet}},
$$t=\frac{2ab}{a+b}=\frac{\tfrac25(3+4i)}{\tfrac15(8+4i)}=\frac{3+4i}{4+2i}=1+\tfrac12i.$$
So $AT=|t-1|=\boxed{\tfrac12}$. As a check, the arc $AB$ subtends $2\phi$ at the center with $\cos2\phi=\tfrac35$, so $\tan\phi=\tfrac12$, and the tangent segment from $T$ to $A$ is $\tan\phi$ in a unit circle ({{ref:fig:tan}}).`
    },
    "p-smt23": {
      kind: "practice",
      slug: "2023-smt-algebra-6",
      answer: "5pi/36",
      hints: [String.raw`Write $z=x+iy$ to identify the line.`, String.raw`Substitute $z=1/w$ and clear the denominator $w\bar w$.`],
      solution: String.raw`With $z=x+iy$ the equation becomes $2iy-4ix=6i$, the line $y=2x+3$, which misses the origin. Put $z=1/w$ and multiply by $w\bar w$:
$$(1-2i)\,\bar w+(-1-2i)\,w=6i\,w\bar w.$$
This has the shape of {{ref:circle-line}} with a $w\bar w$ term, so it is a circle, and $w=0$ satisfies it. The circle through $0$ has its diameter along the perpendicular from $0$ to the line, and its far end is the image of the foot of that perpendicular. The foot is at distance $\tfrac3{\sqrt5}$, so the diameter is $\tfrac{\sqrt5}3$ ({{ref:fig:smt23}}). The region bounded by the origin and the image set is this disk, with area
$$\pi\Bigl(\frac{\sqrt5}6\Bigr)^2=\boxed{\frac{5\pi}{36}}.$$

{{fig:smt23}}`
    },
    "p-aime92": {
      kind: "practice",
      slug: "1992-aime-10",
      answer: "572",
      hints: [String.raw`The first condition is a square. For the second, write $\frac{40}{\bar z}=\frac{40z}{|z|^2}$.`, String.raw`Each condition $\operatorname{Re}\le1$ and $\operatorname{Im}\le1$ excludes the inside of a circle through the origin.`],
      solution: String.raw`The condition on $z/40$ puts $z=x+iy$ in the square $[0,40]^2$. Since $\frac{40}{\bar z}=\frac{40z}{|z|^2}$, the second condition keeps $x,y\ge0$ and asks
$$40x\le x^2+y^2,\qquad 40y\le x^2+y^2.$$
These say that $z$ is outside the circles of radius $20$ centered at $20$ and at $20i$ ({{ref:fig:aime92}}). Each circle covers half a disk inside the square, $200\pi$, and the two half disks overlap in a lens of area $2(100\pi-200)$. So the excluded area is
$$400\pi-(200\pi-400)=200\pi+400,$$
and the region has area $1600-400-200\pi=1200-200\pi\approx571.7$. The nearest integer is $\boxed{572}$.

{{fig:aime92}}`
    },
    "c-off": {
      kind: "checkpoint",
      answer: "A",
      q: String.raw`Points $a$ and $b$ are on the unit circle. What is the reflection of the center $0$ in line $AB$?`,
      choices: [String.raw`$a+b$`, String.raw`$\tfrac12(a+b)$`, String.raw`$ab$`, String.raw`$-ab$`],
      solution: String.raw`$a+b$. Put $z=0$ in {{ref:reflect}}: $a+b-ab\cdot\bar0=a+b$. The midpoint $\tfrac12(a+b)$ is the foot of the perpendicular from $0$, which is the midpoint of the chord. Writing $\bar0$ as $1/0$ would be meaningless, which is the reason to use $\bar z$ and not $1/z$.`
    },
    "e-cmimc16": {
      kind: "example",
      slug: "2016-cmimc-geometry-6",
      title: String.raw`An orthocenter hidden in a parallelogram`,
      solution: String.raw`The point $P$ lies on the altitude from $C$ and the altitude from $A$ of triangle $ABC$, so $P$ is its orthocenter ({{ref:fig:cmimc16g}}). Put the circumcenter of $ABC$ at $0$ and let $R$ be the circumradius. Scaling {{ref:orth}} by $R$ keeps the formula $p=a+b+c$. In a parallelogram $d=a+c-b$, so
$$PB=|p-b|=|a+c|,$$
$$PD=|p-d|=|2b|=2R.$$
Thus $2R=821$. For the diagonal, the parallelogram law gives
$$|a+c|^2+|a-c|^2=2|a|^2+2|c|^2=4R^2,$$
so
$$AC^2=821^2-700^2=121\cdot1521,$$
and $AC=11\cdot39=\boxed{429}$.

{{fig:cmimc16g}}`
    },
    "e-pumac19": {
      kind: "example",
      slug: "2019-pumac-division-a-geometry-2",
      title: String.raw`The reflected orthocenter on the circle`,
      solution: String.raw`Let $F$ be the foot of the altitude from $A$. By {{ref:orth}}, the second point where this altitude meets the circle is $-bc/a$, the reflection of $H$ in $BC$. So $D$ is that reflection and $FD=FH$ ({{ref:fig:pumac19}}). Triangles $ABC$ and $HBC$ share the base $BC$, so the area ratio is $AF:HF=5$. Put $FH=FD=t$ and $AF=5t$. The right triangles $ABF$ and $DBF$ share $BF$:
$$36-25t^2=BF^2=4-t^2,$$
so $t^2=\tfrac43$ and $BF^2=\tfrac83$. Now $A$, $B$, $D$ lie on the circumcircle, and in triangle $ABD$
$$R=\frac{AB\cdot BD\cdot AD}{4[ABD]}=\frac{6\cdot2\cdot AD}{2\,AD\cdot BF}=\frac6{BF}.$$
So $R^2=\tfrac{36\cdot3}8=\tfrac{27}2$, and $m+n=\boxed{29}$.

{{fig:pumac19}}`
    },
    "e-off": {
      kind: "example",
      title: String.raw`Reflecting a point that is not on the circle`,
      problem: String.raw`On the unit circle take $a=1$, $b=i$, $c=-1$ and $d=\tfrac35-\tfrac45i$, as in the earlier example of two chords. Lines $AC$ and $BD$ meet at $P$. Find the reflection of $P$ in line $AB$.

{{fig:off}}`,
      solution: String.raw`The earlier example found $p=\tfrac13$. First test it against both chord equations of {{ref:chord}}. For $AC$, $p+ac\,\bar p=\tfrac13-\tfrac13=0=a+c$. For $BD$, with $bd=\tfrac45+\tfrac35i$,
$$p+bd\,\bar p=\tfrac13+\tfrac4{15}+\tfrac15i=\tfrac35+\tfrac15i=b+d.$$
Now reflect with {{ref:reflect}}, using $\bar p=\tfrac13$:
$$a+b-ab\,\bar p=1+i-\tfrac13i=1+\tfrac23i.$$
The tempting slip is to write $\bar p=1/p=3$, which gives $1-2i$, a point at the wrong distance from $AB$. As a check, $AB$ is the line $x+y=1$, the point $(\tfrac13,0)$ is $\tfrac{2/3}{\sqrt2}$ from it, and so is $(1,\tfrac23)$, on the other side ({{ref:fig:off}}).`
    },
    "p-nine": {
      kind: "practice",
      answer: "sqrt(5)/2",
      problem: String.raw`Triangle $ABC$ has vertices $A=(0,5)$, $B=(-5,0)$ and $C=(4,-3)$, and its circumcenter is the origin $O$. Find the distance from $O$ to the nine-point center of $ABC$.

{{fig:nine}}`,
      hints: [String.raw`All three vertices are $5$ from $O$. Scale by $\tfrac15$, or use $h=a+b+c$ directly at radius $5$.`],
      solution: String.raw`Each vertex is at distance $5$ from $O$, so $O$ is the circumcenter, and the formula $h=a+b+c$ of {{ref:orth}} holds at radius $5$ as well. So
$$h=5i-5+4-3i=-1+2i,$$
and the nine-point center is $\tfrac12h=-\tfrac12+i$. Its distance from $O$ is $\boxed{\tfrac{\sqrt5}2}$ ({{ref:fig:nine}}).`
    },
    "p-second": {
      kind: "practice",
      answer: "7sqrt(2)",
      problem: String.raw`Triangle $ABC$ has vertices $A=(3,4)$, $B=(-5,0)$ and $C=(0,-5)$. The altitude from $A$ meets the circumcircle again at $D$. Find $AD$.

{{fig:second}}`,
      hints: [String.raw`Scale by $\tfrac15$ so the circumcircle is the unit circle. Then $D=-bc/a$.`],
      solution: String.raw`At scale $\tfrac15$, $a=\tfrac35+\tfrac45i$, $b=-1$ and $c=-i$. By {{ref:orth}},
$$d=-\frac{bc}a=-\frac i{a}=-i\Bigl(\tfrac35-\tfrac45i\Bigr)=-\tfrac45-\tfrac35i.$$
Back at scale $5$, $D=(-4,-3)$. Then $AD=|(7,7)|=\boxed{7\sqrt2}$. Check: $BC$ has slope $-1$ and $AD$ has slope $1$ ({{ref:fig:second}}).`
    },
    "p-chmmc21": {
      kind: "practice",
      slug: "2021-chmmc-individual-15",
      answer: "46",
      hints: [String.raw`A circle through $B$, $H$, $O$, $C$ forces $\angle BHC=\angle BOC$. Find angle $A$.`, String.raw`Turn the picture so that $BC$ is horizontal. Then $b+c$ is a simple number and $h=a+(b+c)$.`],
      solution: String.raw`The circle through $B$, $H$, $O$, $C$ gives $\angle BHC=\angle BOC$, that is, $180^\circ-A=2A$, so $A=60^\circ$. Use the unit circle and turn it so that
$$b=e^{-i\cdot150^\circ},\qquad c=e^{-i\cdot30^\circ},\qquad b+c=-i.$$
Then $BC$ is the line $y=-\tfrac12$. Let $a=e^{i\alpha}$, so $h=a-i$ ({{ref:fig:chmmc21}}). The point $T=sh$ of line $OH$ with imaginary part $-\tfrac12$ has $s=\tfrac1{2(1-\sin\alpha)}$, and since $|a-i|^2=2-2\sin\alpha$,
$$TO=s\,|h|=\frac1{\sqrt{2(1-\sin\alpha)}}.$$
The inscribed angles are $B=\tfrac12(\alpha+30^\circ)$ and $C=\tfrac12(210^\circ-\alpha)$, so $B-C=\alpha-90^\circ$ and $\sin\alpha=\cos(B-C)=\tfrac{11}{32}$. Hence
$$TO=\frac1{\sqrt{21/16}}=\frac{4\sqrt{21}}{21},$$
and $m+n+p=4+21+21=\boxed{46}$.

{{fig:chmmc21}}`
    },
    "p-pumac15": {
      kind: "practice",
      slug: "2015-pumac-division-a-geometry-6",
      answer: "11",
      hints: [String.raw`With $R=1$, $AH=|b+c|=2\cos A$ and $AD=2\sin B\sin C$. Turn $AH=HD$ into a condition on $\tan B\tan C$.`, String.raw`The tangent segment from the meeting point of two tangents to the circle is $\tan$ of half the central angle. So the side of $XYZ$ through $A$ is $\tan B+\tan C$.`],
      solution: String.raw`With $R=1$ and $O=0$, $AH=|h-a|=|b+c|=2\cos A$ by {{ref:orth}}, and the altitude is $AD=2\sin B\sin C$. So
$$HD=2\sin B\sin C-2\cos A=2\cos B\cos C.$$
The condition $AH=HD$ becomes $\cos A=\cos B\cos C$. Since $\cos A=-\cos(B+C)$, this says $\tan B\tan C=2$.

The tangents at $A$ and $C$ meet at a point whose tangent segments have length $\tan B$, because the central angle $AOC$ is $2B$. So the side of $XYZ$ through $A$ is $\tan B+\tan C$, and the others are $\tan A+\tan C$ and $\tan A+\tan B$ ({{ref:fig:pumac15}}). In a triangle $\tan A+\tan B+\tan C=\tan A\tan B\tan C$, so $\tan A+\tan B+\tan C=2\tan A$, that is, $\tan A=\tan B+\tan C$. The sides are therefore $\tan A$, $\tan A+\tan B$, $\tan A+\tan C$, with $\tan A$ the smallest. Say $\tan B<\tan C$. The middle side is the average of the other two:
$$2(\tan A+\tan B)=2\tan A+\tan C,$$
so $\tan C=2\tan B$. With $\tan B\tan C=2$ this gives $\tan B=1$, $\tan C=2$, $\tan A=3$. Then $\sin A=\tfrac3{\sqrt{10}}$, $\sin B=\tfrac1{\sqrt2}$, $\sin C=\tfrac2{\sqrt5}$, and
$$[ABC]=2\sin A\sin B\sin C=\frac{12}{10}=\frac65.$$
So $p+q=\boxed{11}$.

{{fig:pumac15}}`
    },
    "e-center": {
      kind: "example",
      title: String.raw`A spiral center from the formula`,
      problem: String.raw`Find the center, the ratio and the angle of the spiral similarity that takes $A=0$ to $C=4$ and $B=2$ to $D=2+4i$.

{{fig:center}}`,
      solution: String.raw`By {{ref:similarity}} the multiplier is
$$u=\frac{d-c}{b-a}=\frac{-2+4i}2=-1+2i,$$
so the ratio is $|u|=\sqrt5$ and the angle is $\arg(-1+2i)\approx116.6^\circ$. The center is
$$s=\frac{ad-bc}{a+d-b-c}=\frac{0-8}{-4+4i}=1+i.$$
Check both pairs: $s+u(a-s)=1+i+(-1+2i)(-1-i)=4$, and $s+u(b-s)=1+i+(-1+2i)(1-i)=2+4i$. {{ref:fig:center}} shows triangles $SAB$ and $SCD$, which are similar with the same orientation.`
    },
    "c-trans": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`For $A=0$, $B=1$, $C=2+i$ and $D=3+i$, what does the center formula $\dfrac{ad-bc}{a+d-b-c}$ give?`,
      choices: [String.raw`The center $0$.`, String.raw`Nothing: the denominator is $0$, and the map is the translation by $2+i$.`, String.raw`The center $1+\tfrac12i$.`, String.raw`A half turn about $\tfrac32+\tfrac12i$.`],
      solution: String.raw`Here $a+d-b-c=3+i-1-2-i=0$, because $d-c=b-a$. The multiplier is $u=1$, so the map is the translation by $c-a=2+i$, which fixes no point. The formula fails exactly in this case, as {{ref:similarity}} says.`
    },
    "e-side": {
      kind: "example",
      title: String.raw`Building a triangle on a given side`,
      problem: String.raw`Let $A=1$ and $B=3+2i$. Find the point $C$ for which triangle $ABC$ is similar to the triangle with vertices $P=0$, $Q=2$, $R=1+i$, in that order, and $C$ is to the left of ray $AB$.

{{fig:side}}`,
      solution: String.raw`The model ratio is $\frac{r-p}{q-p}=\frac{1+i}2$. The direct similarity gives
$$c_1=a+(b-a)\cdot\frac{1+i}2=1+(2+2i)\frac{1+i}2=1+2i,$$
and the indirect one gives
$$c_2=a+(b-a)\cdot\frac{1-i}2=1+2=3.$$
To choose, compute $\frac{c_1-a}{b-a}=\frac{2i}{2+2i}=\frac{1+i}2$, with positive imaginary part, and $\frac{c_2-a}{b-a}=\frac{1-i}2$, with negative imaginary part. So $C=1+2i$ ({{ref:fig:side}}). Check one more length: the model has $PR=\sqrt2=PQ/\sqrt2$, and $AC=2=AB/\sqrt2$.`
    },
    "c-compose": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`Reflect in the real axis, $z\mapsto\bar z$, and then in the line through $0$ at $30^\circ$, $z\mapsto e^{i\pi/3}\bar z$. What is the composite map?`,
      choices: [String.raw`A rotation by $30^\circ$ about $0$`, String.raw`A rotation by $60^\circ$ about $0$`, String.raw`A reflection`, String.raw`A translation`],
      solution: String.raw`The composite is $z\mapsto e^{i\pi/3}\,\overline{\bar z}=e^{i\pi/3}z$, a rotation by $60^\circ$ about $0$. Two indirect maps compose to a direct one, and reflections in lines meeting at $30^\circ$ give a turn through twice that angle.`
    },
    "e-amc25": {
      kind: "example",
      slug: "2025-amc-12b-22",
      title: String.raw`Multiplying by z is a similarity`,
      solution: String.raw`The three vertices are $z$ times $2$, $1+i$ and $1-i$. The map $w\mapsto zw$ is a direct similarity with ratio $|z|$, so it multiplies areas by $|z|^2$ ({{ref:fig:amc25}}). The model triangle with vertices $2$, $1+i$, $1-i$ has a vertical base of length $2$ and height $1$, so its area is $1$, and the triangle has area $|z|^2$.

The condition $|4z-2|=1$ says $|z-\tfrac12|=\tfrac14$: $z$ is on the circle of radius $\tfrac14$ about $\tfrac12$. The largest $|z|$ on it is $\tfrac12+\tfrac14=\tfrac34$, at $z=\tfrac34$. The greatest area is $\tfrac9{16}$, answer $\boxed{\text{C}}$.

{{fig:amc25}}`
    },
    "e-pumac23": {
      kind: "example",
      slug: "2023-pumac-division-a-geometry-6",
      title: String.raw`Two circumcenters related by the same similarity`,
      solution: String.raw`The sides of $AB'C'$ are $\tfrac{\sqrt6}2$ times those of $ABC$. The problem intends the two triangles to have the same orientation, so there is a spiral similarity about $A$, with multiplier $u=\tfrac{\sqrt6}2e^{i\cdot75^\circ}$, taking $B$ to $B'$ and $C$ to $C'$. The same center also takes $B$ to $C$ and $B'$ to $C'$ (G3.4.3). Lines $BB'$ and $CC'$ meet at $D$, so by G3.4.2 the center $A$ lies on the circles $BCD$ and $B'C'D$ ({{ref:fig:pumac23}}).

So $O$ is the circumcenter of $ABC$ and $O'$ the circumcenter of $AB'C'$, which is the image of $O$: $o'-a=u(o-a)$. Hence
$$OO'=|u-1|\cdot AO.$$
Triangle $ABC$ has sides $14$, $30$, $40$, area $168$ by Heron's formula and circumradius $\tfrac{14\cdot30\cdot40}{4\cdot168}=25$. Also
$$|u-1|^2=\tfrac32+1-\sqrt6\cos75^\circ=1+\tfrac{\sqrt3}2=\Bigl(\tfrac{1+\sqrt3}2\Bigr)^2.$$
So $OO'=\tfrac{25+25\sqrt3}2$, and $a+b+c+d=25+25+3+2=\boxed{55}$.

{{fig:pumac23}}`
    },
    "p-side": {
      kind: "practice",
      answer: "sqrt(17)/2",
      problem: String.raw`Let $A=1$ and $B=1+2i$. Triangle $ABC$ is similar to the triangle with vertices $P=0$, $Q=4$, $R=4+3i$, in that order, and $C$ is to the left of ray $AB$. Find the distance from the origin to $C$.`,
      hints: [String.raw`Compute both candidates $c=a+(b-a)\frac{r-p}{q-p}$ and its mirror image, and test the side with the sign of $\operatorname{Im}\frac{c-a}{b-a}$.`],
      solution: String.raw`The model ratio is $\frac{4+3i}4$. The direct candidate is
$$c=1+2i\cdot\frac{4+3i}4=1+\frac{-6+8i}4=-\tfrac12+2i.$$
Then $\frac{c-a}{b-a}=\frac{4+3i}4$ has positive imaginary part, so this $C$ is to the left of ray $AB$. (The indirect candidate, $\tfrac52+2i$, is its mirror image in $AB$.) The distance is $\sqrt{\tfrac14+4}=\boxed{\tfrac{\sqrt{17}}2}$ ({{ref:fig:pside}}).

{{fig:pside}}`
    },
    "p-lehigh07": {
      kind: "practice",
      slug: "2007-lehigh-math-contest-40",
      answer: "2sqrt(25+12sqrt(3))",
      hints: [String.raw`Turn the plane about $A$ by $60^\circ$ so that $B$ goes to $C$, and follow $P$.`, String.raw`The image $P'$ makes a $6$, $8$, $10$ triangle with $P$ and $C$.`],
      solution: String.raw`Label so that $c-a=\omega(b-a)$ with $\omega=e^{i\pi/3}$, and let $P'$ be the image of $P$ under the same turn about $A$: $p'-a=\omega(p-a)$. Then triangle $APP'$ is equilateral, so $PP'=6$, and
$$|p'-c|=|\omega(p-b)|=8.$$
Triangle $PP'C$ has sides $6$, $8$, $10$, so its angle at $P'$ is $90^\circ$ ({{ref:fig:lehigh07}}). Hence $\angle AP'C=60^\circ+90^\circ=150^\circ$, and the turn takes angle $APB$ to angle $AP'C$, so $\angle APB=150^\circ$. In triangle $APB$,
$$AB^2=36+64-96\cos150^\circ=100+48\sqrt3.$$
So the side is $\sqrt{100+48\sqrt3}=\boxed{2\sqrt{25+12\sqrt3}}$.

{{fig:lehigh07}}`
    },
    "p-compose": {
      kind: "practice",
      answer: "2sqrt(10)/5",
      problem: String.raw`Apply $z\mapsto(1+i)\bar z+2$ and then $z\mapsto(1-i)\bar z$. The composite is a direct similarity. Find the distance from $0$ to its center.`,
      hints: [String.raw`Substitute the first map into the second. The two conjugations cancel.`],
      solution: String.raw`The composite is
$$\begin{aligned}(1-i)\,\overline{(1+i)\bar z+2}&=(1-i)\bigl((1-i)z+2\bigr)\\&=-2i\,z+2-2i.\end{aligned}$$
Its multiplier $-2i$ is not $1$, so by {{ref:similarity}} the center is
$$\frac{2-2i}{1+2i}=\frac{(2-2i)(1-2i)}5=-\tfrac25-\tfrac65i,$$
at distance $\tfrac{\sqrt{40}}5=\boxed{\tfrac{2\sqrt{10}}5}$ from $0$.`
    },
    "c-predict": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`The square $A,B,C,D=1,i,-1,-i$ carries the weights $3,-1,-1,-1$. What is $3PA^2-PB^2-PC^2-PD^2$ for a point $P=p$?`,
      choices: [String.raw`$0$`, String.raw`$-8\operatorname{Re}p$`, String.raw`$-4\operatorname{Re}p$`, String.raw`$-8\operatorname{Im}p$`],
      solution: String.raw`$-8\operatorname{Re}p$. The weights add to $W=0$, so the constant term vanishes, and
$$S=3\cdot1-i-(-1)-(-i)=4.$$
By {{ref:cancel}} the sum is $-2\operatorname{Re}(\bar p\cdot4)=-8\operatorname{Re}p$.`
    },
    "e-flag": {
      kind: "example",
      title: String.raw`Weights that leave one coordinate`,
      problem: String.raw`Square $ABCD$ is inscribed in a circle of radius $5$, and a point $P$ has $PA=\sqrt{10}$, $PB=2\sqrt5$ and $PC=5\sqrt2$. Find $PD$, and the distance from $P$ to the diagonal $BD$.`,
      solution: String.raw`Put the center at $0$ with $a=5$, $b=5i$, $c=-5$, $d=-5i$. The alternating weights $1,-1,1,-1$ have $W=0$ and $S=a-b+c-d=0$, so by {{ref:cancel}}
$$PA^2-PB^2+PC^2-PD^2=0,$$
which gives $PD^2=10-20+50=40$ and $PD=2\sqrt{10}$.

For the distance, choose weights that leave only $\operatorname{Re}p$. The weights $2,-1,0,-1$ on $A,B,C,D$ have $W=0$ and $S=2a-b-d=10$, so
$$2PA^2-PB^2-PD^2=-2\operatorname{Re}(10\bar p)=-20\operatorname{Re}p.$$
The left side is $20-20-40=-40$, so $\operatorname{Re}p=2$. The diagonal $BD$ is the imaginary axis, so $P$ is at distance $\boxed{2}$ from it ({{ref:fig:flag}}). In fact $P=2+i$.

{{fig:flag}}`
    },
    "e-gimy26": {
      kind: "example",
      slug: "2026-girls-in-math-at-yale-individual-12",
      title: String.raw`The sum over every pair first`,
      solution: String.raw`First add $|v_j-v_k|^2$ over all $190$ pairs of the twenty points. Over ordered pairs, including $j=k$,
$$\begin{aligned}\sum_{j,k}|v_j-v_k|^2&=\sum_{j,k}\bigl(2-2\operatorname{Re}(v_j\bar v_k)\bigr)\\&=2\cdot400-2\Bigl|\sum_jv_j\Bigr|^2=800,\end{aligned}$$
since the twenty vertices add to $0$ by {{ref:cancel}}. Each unordered pair is counted twice, so the pairs give $400$.

A random triangle $ABC$ uses three of the pairs. Every pair lies in $18$ of the $\binom{20}3=1140$ triangles, so the total of $AB^2+BC^2+CA^2$ over all triangles is $18\cdot400$, and the expected value is
$$\frac{18\cdot400}{1140}=\frac{120}{19}.$$
So $m+n=\boxed{139}$ ({{ref:fig:gimy26}}).

{{fig:gimy26}}`
    },
    "c-step": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`A token starts at a vertex of a regular $12$-gon and makes $12$ moves, each $8$ vertices counterclockwise. Which vertices does it land on?`,
      choices: [String.raw`All $12$ vertices, once each.`, String.raw`$3$ vertices, four times each.`, String.raw`$4$ vertices, three times each.`, String.raw`$6$ vertices, twice each.`],
      solution: String.raw`Three vertices, four times each. Since $\gcd(8,12)=4$, the number $\zeta^8$ is a primitive cube root of unity, so the token returns to its start every $3$ moves. In $12$ moves it goes around that equilateral triangle four times.`
    },
    "e-amc22": {
      kind: "example",
      slug: "2022-amc-12b-24",
      title: String.raw`Fourth powers of chords`,
      solution: String.raw`Let $\zeta=e^{2\pi i/7}$ and the vertices be $v_k=\zeta^k$. For $x=v_j\bar v_k=\zeta^{j-k}$,
$$|v_j-v_k|^2=2-x-\bar x,$$
$$|v_j-v_k|^4=6+x^2+\bar x^{\,2}-4x-4\bar x,$$
using $x\bar x=1$. Add over all $49$ ordered pairs $(j,k)$, which include $j=k$ (where the chord is $0$). For each fixed $m\in\{1,2,-1,-2\}$,
$$\sum_{j,k}\zeta^{m(j-k)}=\Bigl|\sum_j\zeta^{mj}\Bigr|^2=0$$
by {{ref:cancel}}. Only the constant survives: the ordered total is $49\cdot6=294$. Each of the $21$ chords appears twice, so the sum is $147$, choice $\boxed{\text{(C)}}$.`
    },
    "p-fourth": {
      kind: "practice",
      answer: "36",
      problem: String.raw`A regular hexagon is inscribed in a circle of radius $1$, and $P$ is any point of the circle. Find the sum of the fourth powers of the distances from $P$ to the six vertices.

{{fig:fourth}}`,
      hints: [String.raw`For $|p|=|v|=1$, write $|p-v|^2=2-\bar pv-p\bar v$ and square it.`],
      solution: String.raw`With $|p|=|v_k|=1$ and $x_k=\bar pv_k$,
$$\begin{aligned}|p-v_k|^4&=(2-x_k-\bar x_k)^2\\&=6+x_k^2+\bar x_k^{\,2}-4x_k-4\bar x_k.\end{aligned}$$
Over the six vertices, $\sum v_k=\sum v_k^2=0$ by {{ref:cancel}}, so the four non-constant terms add to $0$ and the total is $6\cdot6=\boxed{36}$, wherever $P$ is on the circle ({{ref:fig:fourth}}).`
    },
    "p-bmt25": {
      kind: "practice",
      slug: "2025-bmt-algebra-7",
      answer: "3125",
      hints: [String.raw`Square each factor as $(\omega^i-\omega^j)(\omega^j-\omega^i)$ up to a sign, so the product runs over ordered pairs.`, String.raw`For fixed $i$, the product of $\omega^i-\omega^j$ over $j\ne i$ is the derivative of $z^5-1$ at $\omega^i$.`],
      solution: String.raw`The indices $1,\dots,5$ give the five fifth roots of unity. Each square is
$$(\omega^i-\omega^j)^2=-(\omega^i-\omega^j)(\omega^j-\omega^i),$$
and there are $10$ factors, so the product equals $(-1)^{10}\prod_{i\ne j}(\omega^i-\omega^j)$, over ordered pairs. By {{ref:product}}, $z^5-1=\prod_j(z-\omega^j)$, so for fixed $i$ the product over $j\ne i$ is the derivative $5z^4$ at $z=\omega^i$. Hence
$$\begin{aligned}\prod_{i\ne j}(\omega^i-\omega^j)&=\prod_i5\omega^{4i}=5^5\,\omega^{4(1+2+3+4+5)}\\&=5^5\omega^{60}=\boxed{3125}.\end{aligned}$$`
    },
    "p-amc11": {
      kind: "practice",
      slug: "2011-amc-12b-24",
      answer: "B",
      hints: [String.raw`Factor $P$ as a quadratic in $z^4$.`, String.raw`Find the distance from $1$ to the nearest root of the other factor. Note that $\sqrt{2+\sqrt3}=\tfrac{\sqrt6+\sqrt2}2$.`],
      solution: String.raw`As a quadratic in $z^4$,
$$P(z)=(z^4-1)\bigl(z^4+(2+\sqrt3)^2\bigr).$$
The first factor gives $\pm1,\pm i$. The second gives four points of modulus $r=\sqrt{2+\sqrt3}$ at $45^\circ$, $135^\circ$, $225^\circ$, $315^\circ$. The distance from $1$ to $re^{i\pi/4}$ satisfies
$$d^2=r^2+1-\sqrt2\,r=3+\sqrt3-(\sqrt3+1)=2,$$
since $\sqrt2\,r=\sqrt2\cdot\tfrac{\sqrt6+\sqrt2}2=\sqrt3+1$. Every other pair of zeros is at least as far apart: two of $\pm1,\pm i$ are at least $\sqrt2$ apart, two outer zeros at least $r\sqrt2$, and an inner and an outer zero at least $\sqrt2$, with equality for neighbors. An octagon has $8$ sides, each at least $\sqrt2$. Alternating inner and outer zeros gives sides of exactly $\sqrt2$, so the minimum is $8\sqrt2$, choice $\boxed{\text{(B)}}$ ({{ref:fig:amc11}}).

{{fig:amc11}}`
    },
    "p-hmmt18": {
      kind: "practice",
      slug: "2018-hmmt-november-theme-9",
      answer: "1048577",
      hints: [String.raw`The square's vertices are the roots of $z^4=\alpha^4$ for some $|\alpha|=1$, and the pentagon's are the roots of $z^5=32\beta^5$ for some $|\beta|=1$.`, String.raw`Use {{ref:product}} twice: first over the pentagon for a fixed vertex of the square, then over the square.`],
      solution: String.raw`Put the common center at $0$. The square's vertices $s$ are the roots of $z^4=\alpha^4$ and the pentagon's vertices $q$ are the roots of $z^5=32\beta^5$, with $|\alpha|=|\beta|=1$. For a fixed $s$, by {{ref:product}},
$$\prod_q|s-q|=|s^5-32\beta^5|.$$
The four values $s=\alpha i^k$ have $s^5=\alpha^5i^k$, and $\prod_k(x-\alpha^5i^k)=x^4-\alpha^{20}$. With $x=32\beta^5$ the whole product is
$$\bigl|2^{20}\beta^{20}-\alpha^{20}\bigr|\le2^{20}+1,$$
with equality when $\beta^{20}=-\alpha^{20}$, which a turn of the pentagon arranges. The maximum is $\boxed{1048577}$ ({{ref:fig:hmmt18}}).

{{fig:hmmt18}}`
    },
    "e-pairA": {
      kind: "example",
      title: String.raw`A point on the circle: center origin`,
      problem: String.raw`Chord $AB$ of a circle of radius $5$ has length $8$. Find the largest value of $PA^2+PB^2$ for $P$ on the circle.`,
      solution: String.raw`Put the center at $0$, so $|a|=|b|=|p|=5$. Then
$$\begin{aligned}PA^2+PB^2={}&|p|^2+|a|^2-2\operatorname{Re}(\bar pa)\\&+|p|^2+|b|^2-2\operatorname{Re}(\bar pb)\\={}&100-2\operatorname{Re}\bigl(\bar p(a+b)\bigr).\end{aligned}$$
The midpoint $M=\tfrac{a+b}2$ of the chord is at distance $\sqrt{25-16}=3$ from the center, so $|a+b|=6$. The real part is at least $-5\cdot6$, with equality when $P$ is the point of the circle opposite $M$. The maximum is $100+60=\boxed{160}$ ({{ref:fig:pairA}}).

{{fig:pairA}}`
    },
    "e-pairB": {
      kind: "example",
      title: String.raw`A point on the line: midpoint origin`,
      problem: String.raw`The same chord $AB$ of length $8$ lies in a circle of radius $5$ and center $O$. A point $P$ on line $AB$ has $OP=7$. Find $PA\cdot PB$.`,
      solution: String.raw`Put the origin at the midpoint of $AB$, with $a=-4$, $b=4$, and the center at $3i$. Then $P=x$ is real, and $OP=7$ gives $x^2+9=49$, so $x^2=40$. Now
$$PA\cdot PB=|x+4|\,|x-4|=|x^2-16|=\boxed{24}.$$
The center origin would have left $p$ on a line not through $0$, with a linear term in each factor ({{ref:fig:pairB}}).

{{fig:pairB}}`
    },
    "c-route": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`A circle with center $O$ has a chord $AB$, and $P$ moves on the circle. Which target and origin go together best?`,
      choices: [String.raw`For $PA^2+PB^2$, the midpoint of $AB$.`, String.raw`For $PA\cdot PB$ with $P$ on line $AB$, the center $O$.`, String.raw`For $PA^2+PB^2$, the center $O$.`, String.raw`For either target, the vertex $A$.`],
      solution: String.raw`For $PA^2+PB^2$ with $P$ on the circle, use the center: $|p|$, $|a|$, $|b|$ are constant and one conjugate term remains. The product along line $AB$ wants the midpoint, as in {{ref:e-pairB}}, and the vertex $A$ helps neither.`
    },
    "p-diff": {
      kind: "practice",
      answer: "80",
      problem: String.raw`Chord $AB$ of a circle of radius $5$ has length $8$, and $P$ is on the circle. Find the largest value of $PA^2-PB^2$.

{{fig:diff}}`,
      hints: [String.raw`With the center at $0$, the constant terms cancel in the difference.`],
      solution: String.raw`With the center at $0$,
$$\begin{aligned}PA^2-PB^2&=-2\operatorname{Re}(\bar pa)+2\operatorname{Re}(\bar pb)\\&=2\operatorname{Re}\bigl(\bar p(b-a)\bigr).\end{aligned}$$
Here $|p|=5$ and $|b-a|=8$, so the value is at most $2\cdot5\cdot8=\boxed{80}$, attained when $p$ points along $b-a$, that is, at the end of the diameter parallel to $AB$ on the side of $B$ ({{ref:fig:diff}}).`
    },
    "p-smt11": {
      kind: "practice",
      slug: "2011-smt-geometry-7",
      answer: "sqrt(5)",
      hints: [String.raw`Turn $P$ about $A$ through $90^\circ$ to $P'$. Then $PP'=\sqrt2\,AP$.`, String.raw`Turn $B$ with it, and compare the broken path $B'P'PC$ with the segment $B'C$.`],
      solution: String.raw`Take $A=0$, $B=1$, $C=1+i$, $D=i$, and turn the plane about $A$ through $-90^\circ$: $P'=-ip$ and $B'=-i$. Triangle $APP'$ is a right isosceles triangle, so $PP'=\sqrt2\,AP$, and the turn keeps lengths, so $B'P'=BP$. Hence
$$\begin{aligned}\sqrt2\,AP+BP+CP&=B'P'+P'P+PC\ge B'C\\&=|1+i-(-i)|=|1+2i|=\sqrt5.\end{aligned}$$
Equality needs $B'$, $P'$, $P$, $C$ in order on one line. The line through $B'=(0,-1)$ and $C=(1,1)$ has slope $2$, and $P=\tfrac35+\tfrac15i$ gives $P'=\tfrac15-\tfrac35i$; both lie on it, in order. That $P$ is inside the square, so the minimum is $\boxed{\sqrt5}$ ({{ref:fig:smt11}}).

{{fig:smt11}}`
    },
    "r-quot": {
      kind: "practice",
      answer: "45",
      problem: String.raw`Let $A=1+i$, $B=4+2i$, $C=3+5i$. Find angle $BAC$ in degrees.`,
      hints: [String.raw`Compute $\dfrac{c-a}{b-a}$.`],
      solution: String.raw`By {{ref:quotient}},
$$\frac{c-a}{b-a}=\frac{2+4i}{3+i}=\frac{(2+4i)(3-i)}{10}=1+i,$$
which has angle $45^\circ$. So $\angle BAC=\boxed{45}$, and also $AC=\sqrt2\,AB$ ({{ref:fig:rquot}}).

{{fig:rquot}}`
    },
    "r-perp": {
      kind: "practice",
      answer: "-5",
      problem: String.raw`Let $A=1$, $B=3+2i$, $C=0$, $D=t+5i$ with $t$ real. For which $t$ is $AB\perp CD$?`,
      hints: [String.raw`The quotient $\dfrac{d-c}{b-a}$ must be purely imaginary.`],
      solution: String.raw`By {{ref:tests}} we need
$$\frac{t+5i}{2+2i}=\frac{(t+5i)(2-2i)}8=\frac{(2t+10)+(10-2t)i}8$$
to be purely imaginary, so $2t+10=0$ and $t=\boxed{-5}$. Check: $(-5+5i)\cdot\overline{(2+2i)}$ has real part $-10+10=0$ ({{ref:fig:rperp}}).

{{fig:rperp}}`
    },
    "r-tan": {
      kind: "practice",
      answer: "5/3",
      problem: String.raw`The points $a=\tfrac{3+4i}5$ and $b=\tfrac{3-4i}5$ lie on the unit circle. The tangents there meet at $T$. Find $OT$.`,
      hints: [String.raw`Use the formula $\dfrac{2ab}{a+b}$ from {{ref:meet}}.`],
      solution: String.raw`Here $ab=1$ and $a+b=\tfrac65$, so by {{ref:meet}} the tangents meet at $\dfrac{2}{6/5}=\tfrac53$. So $OT=\boxed{\tfrac53}$ ({{ref:fig:rtan}}). As a check, $OT\cdot OM=\tfrac53\cdot\tfrac35=1$, where $M$ is the midpoint of the chord.

{{fig:rtan}}`
    },
    "r-reflect": {
      kind: "practice",
      answer: "sqrt(2)",
      problem: String.raw`Reflect the point $2$ in the chord of the unit circle through $1$ and $i$. How far is the image from the origin?`,
      hints: [String.raw`Use $z\mapsto a+b-ab\bar z$ from {{ref:reflect}}.`],
      solution: String.raw`By {{ref:reflect}} the image is
$$1+i-i\cdot\bar2=1-i,$$
at distance $\boxed{\sqrt2}$ from $0$. The midpoint $\tfrac{3-i}2$ of $2$ and $1-i$ lies on the chord $x+y=1$, as it should ({{ref:fig:rreflect}}).

{{fig:rreflect}}`
    },
    "r-orth": {
      kind: "practice",
      answer: "sqrt(5)/5",
      problem: String.raw`A triangle has vertices $1$, $i$ and $\tfrac{-4-3i}5$ on the unit circle. Find the distance from the center to the orthocenter.`,
      hints: [String.raw`With the circumcenter at $0$, the orthocenter is $a+b+c$.`],
      solution: String.raw`By {{ref:orth}},
$$h=1+i-\tfrac45-\tfrac35i=\tfrac15+\tfrac25i,$$
so $OH=\sqrt{\tfrac1{25}+\tfrac4{25}}=\boxed{\tfrac{\sqrt5}5}$ ({{ref:fig:rorth}}).

{{fig:rorth}}`
    },
    "r-spiral": {
      kind: "practice",
      answer: "sqrt(2)/2",
      problem: String.raw`A spiral similarity takes $0$ to $1$ and $1$ to $1+i$. Find the distance from $0$ to its center.`,
      hints: [String.raw`Write the map as $uz+v$ and find $u$ and $v$ from the two conditions.`],
      solution: String.raw`From $v=1$ and $u+v=1+i$ we get $u=i$, a quarter turn. By {{ref:similarity}} the center is
$$\frac v{1-u}=\frac1{1-i}=\frac{1+i}2,$$
at distance $\boxed{\tfrac{\sqrt2}2}$ from $0$ ({{ref:fig:rspiral}}).

{{fig:rspiral}}`
    },
    "r-poly": {
      kind: "practice",
      answer: "40",
      problem: String.raw`A regular octagon is inscribed in a circle of radius $1$ with center $O$, and $OP=2$. Find the sum of the squares of the distances from $P$ to the eight vertices.`,
      hints: [String.raw`Equal weights give $S=0$ in {{ref:cancel}}.`],
      solution: String.raw`With equal weights, $S=0$, so by {{ref:cancel}} the sum is $8\bigl(|p|^2+1\bigr)=8\cdot5=\boxed{40}$, whatever the direction of $P$ ({{ref:fig:rpoly}}).

{{fig:rpoly}}`
    },
    "r-flank": {
      kind: "practice",
      answer: "2sqrt(21)",
      problem: String.raw`Triangle $ABC$ has $AB=5$, $AC=7$, $BC=8$. Squares $ABDE$ and $ACFG$ are erected outward, so that $E$ and $G$ are the vertices next to $A$. Find $EG$.`,
      hints: [String.raw`The opening of the chapter shows that $EG=2AM$, where $M$ is the midpoint of $BC$.`],
      solution: String.raw`With $A=0$, the opening shows $g-e=i(b+c)=2i\,m$, so $EG=2AM$. The median satisfies
$$AM^2=\frac{2\cdot25+2\cdot49-64}4=21,$$
so $EG=\boxed{2\sqrt{21}}$ ({{ref:fig:rflank}}).

{{fig:rflank}}`
    },
    "r-aime12": {
      kind: "practice",
      slug: "2012-aime-ii-6",
      answer: "125",
      hints: [String.raw`Factor the distance as $|z|^3\,|z^2-(1+2i)|$.`],
      solution: String.raw`The distance is
$$\begin{aligned}|z^5-(1+2i)z^3|&=|z|^3\,\bigl|z^2-(1+2i)\bigr|\\&=125\,\bigl|z^2-(1+2i)\bigr|.\end{aligned}$$
The point $z^2$ moves on the circle of radius $25$, and it is farthest from $1+2i$ at the opposite end of the diameter through that point:
$$z^2=-\frac{25}{\sqrt5}(1+2i)=-5\sqrt5\,(1+2i).$$
Then $z^4=125(1+2i)^2=-375+500i$, so $c+d=\boxed{125}$. The condition $b>0$ picks one of the two square roots and does not change $z^4$ ({{ref:fig:raime12}}).

{{fig:raime12}}`
    },
    "r-amc19": {
      kind: "practice",
      slug: "2019-amc-12b-24",
      answer: "C",
      hints: [String.raw`The set is the sum of three unit segments in the directions $1$, $\omega$, $\omega^2$.`],
      solution: String.raw`The numbers $1$, $\omega$, $\omega^2$ are three unit vectors at $120^\circ$ to each other. Adding the segments from $0$ to $1$ and from $0$ to $\omega$ gives a rhombus with angle $120^\circ$; adding the third segment sweeps it into a regular hexagon of side $1$ ({{ref:fig:ramc19}}). Its area is $6\cdot\tfrac{\sqrt3}4=\tfrac32\sqrt3$, choice $\boxed{\text{(C)}}$.

{{fig:ramc19}}`
    },
    "h-cmimc22": {
      kind: "practice",
      slug: "2022-cmimc-geometry-division-1-5",
      answer: "10",
      hints: [String.raw`$AH=2R\cos A$ fixes angle $A$, and $AI=\dfrac r{\sin(A/2)}$ fixes $r$.`, String.raw`Section 3 gives $OH^2=9R^2-(a^2+b^2+c^2)$. Find $b+c$ and $bc$.`],
      solution: String.raw`Since $AO=R=13$ and $AH=2R\cos A=13$, we get $\cos A=\tfrac12$ and $A=60^\circ$. Then $AI=\dfrac r{\sin30^\circ}=2r=11$, so $r=\tfrac{11}2$. The side $a=2R\sin A=13\sqrt3$. The tangent length from $A$ is $s-a=r\cot30^\circ=\tfrac{11\sqrt3}2$, so $s=\tfrac{37\sqrt3}2$ and $b+c=2s-a=24\sqrt3$. The law of cosines with $A=60^\circ$ gives
$$a^2=(b+c)^2-3bc,$$
$$507=1728-3bc,\qquad bc=407.$$
So $b^2+c^2=1728-814=914$ and $a^2+b^2+c^2=1421$. With the circumcenter at $0$, $h=a+b+c$ as in {{ref:orth}}, and the computation of Section 3 gives
$$OH^2=9R^2-(a^2+b^2+c^2)=1521-1421=100.$$
So $OH=\boxed{10}$ ({{ref:fig:hcmimc22}}).

{{fig:hcmimc22}}`
    },
    "h-aime09": {
      kind: "practice",
      slug: "2009-aime-ii-13",
      answer: "672",
      hints: [String.raw`Complete the semicircle to a circle. The points $A$, $C_1,\dots,C_6$, $B$ and their mirror images are the vertices of a regular $14$-gon.`, String.raw`Write each chord as $2|1-\zeta^k|$ with $\zeta=e^{i\pi/7}$.`],
      solution: String.raw`Put the center at $0$ with $A=2$, $B=-2$ and $C_k=2\zeta^k$, where $\zeta=e^{i\pi/7}$ is a primitive $14$th root of unity. Then
$$AC_k=2|1-\zeta^k|,$$
$$BC_k=2|1+\zeta^k|=2|1-\zeta^{k+7}|.$$
As $k$ runs over $1,\dots,6$, the exponents $k$ and $k+7$ run over $1,\dots,13$ except $7$. By {{ref:product}} the product of $|1-\zeta^j|$ over $j=1,\dots,13$ is $14$, and the missing factor is $|1-\zeta^7|=2$. So
$$n=2^{12}\cdot\frac{14}2=28672,$$
and the remainder is $\boxed{672}$ ({{ref:fig:haime09}}).

{{fig:haime09}}`
    },
    "h-napoleon": {
      kind: "practice",
      answer: "sqrt(25/3+4sqrt(3))",
      problem: String.raw`Equilateral triangles are erected outward on the three sides of a right triangle with legs $3$ and $4$. Show that their centers form an equilateral triangle, and find its side.`,
      hints: [String.raw`Let $\omega=e^{2\pi i/3}$. The center of the triangle on $AB$ is the center of a turn through $120^\circ$ that takes $A$ to $B$.`, String.raw`A triangle $XYZ$ is equilateral, with this orientation, exactly when $x+\omega y+\omega^2z=0$.`],
      solution: String.raw`Let the triangle $ABC$ be counterclockwise and $\omega=e^{2\pi i/3}$. The center $N_c$ of the outward triangle on $AB$ sees $AB$ at $120^\circ$, and the turn about $N_c$ through $-120^\circ$ takes $A$ to $B$: $b-n_c=\bar\omega(a-n_c)$. So
$$n_c=\frac{b-\bar\omega a}{1-\bar\omega},$$
and cyclically $n_a=\dfrac{c-\bar\omega b}{1-\bar\omega}$, $n_b=\dfrac{a-\bar\omega c}{1-\bar\omega}$. Then
$$\begin{aligned}&(1-\bar\omega)(n_a+\omega n_b+\omega^2n_c)\\&=(c-\bar\omega b)+\omega(a-\bar\omega c)\\&\quad+\omega^2(b-\bar\omega a).\end{aligned}$$
Using $\omega\bar\omega=1$ and $\omega^2=\bar\omega$, the right side is
$$c-\bar\omega b+\omega a-c+\bar\omega b-\omega a=0.$$ A triangle $XYZ$ is equilateral exactly when $x+\omega y+\omega^2z=0$ in one of its two orientations, so $N_aN_bN_c$ is equilateral.

For the side, $AN_b=\tfrac b{\sqrt3}$ and $AN_c=\tfrac c{\sqrt3}$, and angle $N_bAN_c$ is $A+60^\circ$. The law of cosines gives
$$\begin{aligned}N_bN_c^2&=\frac{b^2+c^2}3-\frac{2bc}3\cos(A+60^\circ)\\&=\frac{a^2+b^2+c^2}6+\frac{2\sqrt3}3K,\end{aligned}$$
after $bc\cos A=\tfrac{b^2+c^2-a^2}2$ and $bc\sin A=2K$. Here $a^2+b^2+c^2=50$ and $K=6$, so the side is $\boxed{\sqrt{\tfrac{25}3+4\sqrt3}}\approx3.91$ ({{ref:fig:hnapoleon}}).

{{fig:hnapoleon}}`
    },
    "h-hmmt22": {
      kind: "practice",
      slug: "2022-hmmt-february-algebra-and-number-theory-7",
      answer: "1152",
      hints: [String.raw`Write the vertices as $z_j=re^{i\theta}\zeta^j$ with $\zeta=e^{2\pi i/5}$, and expand $x_j^k$ and $y_j^k$ with $x=\tfrac{z+\bar z}2$, $y=\tfrac{z-\bar z}{2i}$.`, String.raw`By {{ref:cancel}} a term $z^m\bar z^{\,k-m}$ survives the sum over $j$ only when $5\mid 2m-k$.`],
      solution: String.raw`Write $z_j=re^{i\theta}\zeta^j$ with $\zeta=e^{2\pi i/5}$. Expanding,
$$\sum_jx_j^k=2^{-k}\sum_m\binom km\sum_jz_j^m\bar z_j^{\,k-m},$$
$$\begin{aligned}\sum_jy_j^k={}&(2i)^{-k}\sum_m\binom km(-1)^{k-m}\\&\cdot\sum_jz_j^m\bar z_j^{\,k-m}.\end{aligned}$$
The inner sum is $r^ke^{i(2m-k)\theta}\sum_j\zeta^{(2m-k)j}$, which by {{ref:cancel}} is $5r^ke^{i(2m-k)\theta}$ if $5\mid2m-k$ and $0$ otherwise.

If $k$ is odd, $2m-k$ is odd, and it is a multiple of $5$ only when $|2m-k|\ge5$, which needs $k\ge5$. So for $k=1,3$ both sums are $0$. For odd $k\ge5$ the surviving terms with $2m-k=\pm5$ give $\cos5\theta$ on one side and $\pm\sin5\theta$ on the other, so equality fails for some pentagon.

If $k$ is even and $k<10$, only $2m=k$ survives. The $x$-side gives $2^{-k}\binom k{k/2}\cdot5r^k$ and the $y$-side gives $(2i)^{-k}(-1)^{k/2}\binom k{k/2}\cdot5r^k$, which is the same since $(2i)^{-k}(-1)^{k/2}=2^{-k}$. So $k=2,4,6,8$ work. For even $k\ge10$ the terms with $2m-k=\pm10$ survive, with opposite signs on the two sides, and equality fails for some $\theta$.

The values are $k=1,2,3,4,6,8$, with product $\boxed{1152}$.`
    },
    "h-aime12": {
      kind: "practice",
      slug: "2012-aime-ii-13",
      answer: "677",
      hints: [String.raw`Put $A=0$. A triangle congruent to $ABC$ with vertex $A$ has its other vertices at $d$ and $d\omega^{\pm1}$, where $\omega=e^{i\pi/3}$.`, String.raw`The two points $D_1$, $D_2$ are mirror images in line $AB$.`],
      solution: String.raw`Let $s^2=111$. Put $A=0$, $B=s$ and $C=s\omega$ with $\omega=e^{i\pi/3}$. A triangle $ADE$ congruent to $ABC$ is equilateral with $AD=s$, so $E=d\omega$ or $E=d\bar\omega$.

For $E=d\omega$, $CE=|d\omega-s\omega|=|d-s|=BD=\sqrt{11}$, so $CE^2=11$.

For $E=d\bar\omega$, $CE^2=|d\bar\omega-s\omega|^2=|d-s\omega^2|^2=2s^2-2\operatorname{Re}\bigl(d\,s\,\bar\omega^{2}\bigr)$. Write $d=se^{\pm i\varphi}$ for the two points, where $\cos\varphi=1-\tfrac{11}{2s^2}=\tfrac{211}{222}$ from $BD^2=2s^2(1-\cos\varphi)$. Adding the two values,
$$\begin{aligned}&\operatorname{Re}\bigl(s^2e^{i\varphi}\bar\omega^2\bigr)+\operatorname{Re}\bigl(s^2e^{-i\varphi}\bar\omega^2\bigr)\\&=2s^2\cos\varphi\cos120^\circ=-s^2\cos\varphi=-\tfrac{211}2.\end{aligned}$$
So these two give $4s^2+211=655$, and with the first kind the total is $655+22=\boxed{677}$ ({{ref:fig:haime12}}).

{{fig:haime12}}`
    }
  },
  review: { title: "Review Problems", items: ["r-quot", "r-perp", "r-tan", "r-reflect", "r-orth", "r-spiral", "r-poly", "r-flank", "r-aime12", "r-amc19"] },
  challenge: { title: "Challenge Problems", items: ["h-cmimc22", "h-aime09", "h-napoleon", "h-hmmt22", "h-aime12"] }
};
