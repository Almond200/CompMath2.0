// Geometry III: the volume review set, "Geometry III Review" (AUTHORING-STANDARD §15.1).
// Its Review Problems are not a thirteenth chapter: each needs ideas from at least two chapters ("uses",
// never shown on the page), they come in mixed order, and only the hardest carry a hint. Archive problems
// are ones no chapter places (curriculum/packets/G3-review.md lists them); the others are our own.
// tools/curriculum/check-matter.cjs checks the set, and tools/curriculum/verify/g3_review.py every answer.
window.MATH_CURRICULUM_REVIEW = window.MATH_CURRICULUM_REVIEW || {};
window.MATH_CURRICULUM_REVIEW["geometry-3"] = {
  title: "Geometry III Review",
  intro: String.raw`These problems review the whole book. Each needs ideas from at least two chapters, and nothing says which: deciding what a problem calls for is part of the work, as it is in a contest. They come in mixed order, roughly easier first. Every solution says what signaled its method, and many compare a second route. Only the hardest problems have a hint.`,
  order: [
    "rv-hmmt26", "rv-aime88", "rv-pumac14", "rv-ball", "rv-pumac11", "rv-cmimc21", "rv-hmmt17n", "rv-mmaths25",
    "rv-hmmt17f", "rv-pedal", "rv-smt19", "rv-aime24", "rv-smt22", "rv-pumac22", "rv-hmmt21", "rv-hmmt09",
    "rv-aime10", "rv-aime02", "rv-cmimc18", "rv-aime19", "rv-aime20b", "rv-aime21", "rv-aime18", "rv-aime20"
  ],
  items: {
    "rv-hmmt26": {
      kind: "review", slug: "2026-hmmt-november-general-6", uses: ["G3.4", "G3.6"],
      answer: "sqrt(105)", prompt: "Enter $AO$.",
      solution: String.raw`Two lines through $O$ parallel to two sides, cut off by the third side: triangle $ODE$ has its sides parallel to those of $ABC$, so one is the image of the other under a homothety, and a homothety fixes everything we need.

__The homothety.__ The sides of $ODE$ lie on lines parallel to $AB$ and $AC$ and on $BC$ itself, and $DE=6$ is not $BC=18$, so the two triangles are not translates: a homothety with ratio $\frac{DE}{BC}=\frac13$ takes $A\mapsto O$, $B\mapsto D$, $C\mapsto E$ ({{go:G3.4:fixed|fixed point of a direct similarity}}). It maps line $BC$ to itself, so its center $Z$ is on $BC$. With $B=0$ and $C=18$ on the $x$-axis, $D=7$ gives $7=z+\frac{0-z}3$, so $z=\frac{21}2$, and indeed $z+\frac{18-z}3=13=E$.

__The apex.__ Coordinates suited to the circle: $O$ is above the midpoint of $BC$, so $O=(9,h)$, and $O=Z+\frac13(A-Z)$ gives $A=(6,3h)$. Now $OB=OA$:
$$81+h^2=(6-9)^2+(3h-h)^2=9+4h^2,$$
so $h^2=24$ and $AO^2=81+24=105$. The triangle with $A=(6,6\sqrt6)$, $B=(0,0)$, $C=(18,0)$ is acute (the foot of $A$ is inside $BC$, and $\overrightarrow{AB}\cdot\overrightarrow{AC}=-72+216>0$), so $AO=\sqrt{105}$.

__Without the homothety.__ Put $A=(p,q)$ and $O=(9,k)$ and write the two parallel conditions and $OA=OB$ as three equations; they give the same answer after some elimination. The homothety replaces that elimination with one ratio.

{{fig:review-hmmt26}}`
    },
    "rv-aime88": {
      kind: "review", slug: "1988-aime-11", uses: ["G3.7", "G3.8"],
      answer: "163", prompt: "Enter the slope.",
      solution: String.raw`A sum of differences that must vanish is a statement about averages: dividing by $5$, the condition says the points $z_k$ and $w_k$ have the same centroid. The question is then which lines can carry points with a given centroid.

__Mean lines are the lines through the centroid.__ Let $g=\frac15\sum w_k$. If $L$ is a mean line, then $\frac15\sum z_k=g$ is an {{go:G3.7:affine|affine combination}} of points of $L$, so $g$ is on $L$. Conversely, if $g$ is on $L$, take every $z_k=g$; then $\sum(z_k-w_k)=5g-\sum w_k=0$. So the mean lines are exactly the lines through $g$.

__The centroid.__ The real parts add to $32-7-9+1-14=3$ and the imaginary parts to $170+64+200+27+43=504$, so $g=\frac35+\frac{504}5i$, the point $\left(\frac35,\frac{504}5\right)$.

__The slope.__ The line through $(0,3)$ and $g$ has slope
$$\frac{\frac{504}5-3}{\frac35}=\frac{489}{3}=163.$$
The uniqueness in the statement is now clear: one line passes through two given points.`
    },
    "rv-pumac14": {
      kind: "review", slug: "2014-pumac-division-b-geometry-8", uses: ["G3.1", "G3.3", "G3.6"],
      answer: "33", prompt: "Enter $p+q$.",
      solution: String.raw`The two meeting points of opposite sides of a cyclic quadrilateral are linked: their powers add up to the square of the distance between them. Knowing $OE$ and $OF$ gives both powers, so the triangle $OEF$ is determined.

__The Miquel point is on $EF$.__ Let the circles $EBC$ and $FCD$ meet again at $M$ ({{go:G3.3:miquel|three linked circles}}). With {{go:G3.1:turn|directed angles}},
$$\begin{aligned}&\measuredangle(ME,MC)+\measuredangle(MC,MF)\\&\quad=\measuredangle(BA,BC)+\measuredangle(DC,DA)=0,\end{aligned}$$
because $ABCD$ is cyclic, so $M$ is on line $EF$, between $E$ and $F$.

__The powers add.__ The power of $F$ with respect to circle $EBCM$ is $FM\cdot FE=FC\cdot FB$, the power of $F$ with respect to the given circle: $14^2-7^2=147$. Likewise $EM\cdot EF=ED\cdot EC=13^2-7^2=120$. Adding, $EF^2=267$.

__The angle.__ By the law of cosines in triangle $OEF$,
$$\cos\angle FOE=\frac{169+196-267}{2\cdot13\cdot14}=\frac{98}{364}=\frac7{26},$$
so $p+q=33$.

__With the polar.__ The point $F$ lies on the {{go:G3.6:polar|polar}} of $E$ (the diagonal points of a cyclic quadrilateral are conjugate). The polar of $E$ is perpendicular to $OE$ at distance $\frac{49}{13}$ from $O$, so $\cos\angle FOE=\frac{49/13}{14}=\frac7{26}$ at once. The first route proves the fact this route quotes.

{{fig:review-pumac14}}`
    },
    "rv-ball": {
      kind: "review", uses: ["G3.10", "G3.11"],
      problem: String.raw`A tetrahedron $ABCD$ has $AB=CD=\sqrt{13}$, $AC=BD=\sqrt{40}$ and $AD=BC=\sqrt{45}$. Find the radius of the largest ball that fits inside it.`,
      answer: "3sqrt(14)/14", prompt: "Enter the radius.",
      solution: String.raw`Opposite edges equal in pairs is the signal for the box: such a tetrahedron sits in a rectangular box, with its edges as face diagonals, and everything about it can be read off the box.

__The box.__ The triangle with sides $\sqrt{13}$, $\sqrt{40}$, $\sqrt{45}$ is acute ($13+40>45$), and by the {{go:G3.11:box|box model}} the box has squared edges $\frac12(40+45-13)=36$, $\frac12(13+45-40)=9$ and $\frac12(13+40-45)=4$: it is $6\times3\times2$, with volume $36$, so the tetrahedron has volume $V=12$. With vertices $(0,0,0)$, $(6,3,0)$, $(6,0,2)$, $(0,3,2)$ the six distances are as given.

__The faces.__ All four faces are congruent to the triangle $\sqrt{13}$, $\sqrt{40}$, $\sqrt{45}$. Its sides are the diagonals of the box's faces $2\times3$, $2\times6$, $3\times6$, so its area is $\frac12\sqrt{(2\cdot3)^2+(2\cdot6)^2+(3\cdot6)^2}=\frac12\sqrt{504}=3\sqrt{14}$, and the total area is $S=12\sqrt{14}$.

__The bound.__ A ball of radius $\rho$ centered at $P$ inside the tetrahedron has $d_i\ge\rho$ for the distances to the four faces, so by the {{go:G3.11:heights|face-distance weights}}
$$\begin{aligned}3V=\sum S_id_i\ge\rho\,S,\\\rho\le\frac{3V}S=\frac{36}{12\sqrt{14}}=\frac{3\sqrt{14}}{14}.\end{aligned}$$
The insphere, centered at the center of the box, touches all four faces and attains the bound. The answer is $\frac{3\sqrt{14}}{14}$.

The inequality is the same weighted-sum argument as {{go:G3.10:weights|bounds from cancelling normals}}: the four face-area vectors add to zero, so no point is far from every face at once.

{{fig:review-ball}}`
    },
    "rv-pumac11": {
      kind: "review", slug: "2011-pumac-division-a-geometry-6", uses: ["G3.1", "G3.10"],
      answer: "17", prompt: "Enter $a+b$.",
      solution: String.raw`A moving point whose definition passes through a fixed angle: the angle $APB$ is constant on the arc, so the chord $MN$ of $\omega_1$ should have constant length, and then its midpoint stays on a circle about $O$. The minimum of $SA$ is then a distance from a point to a circle.

__The chord has constant length.__ Put $O=(0,0)$ and the center of $\omega_2$ at $(5,0)$; then $A,B=(\frac{18}5,\pm\frac{24}5)$, and the major arc is the arc with $x>\frac{18}5$, outside $\omega_1$. From the outside point $P$, the secants $PAM$ and $PBN$ give $\angle MPN=\frac12(\text{arc }MN-\text{arc }AB)$, so arc $MN$ is constant. With $\cos\alpha=\frac35$ for half of arc $AB$ of $\omega_1$, and $\cos\gamma=\frac{7}{25}$ for the inscribed angle $APB$ (half the minor arc of $\omega_2$, whose half-angle at its center has cosine $\frac{7/5}{5}$), the chord is
$$MN=12\sin(\alpha+\gamma)=12\left(\tfrac45\cdot\tfrac{7}{25}+\tfrac35\cdot\tfrac{24}{25}\right)=\frac{48}5.$$

__The midpoint stays on a circle.__ So $OS^2=36-\left(\frac{24}5\right)^2=\frac{324}{25}$: $S$ is on the circle about $O$ of radius $\frac{18}5$, and
$$SA\ge OA-OS=6-\tfrac{18}5=\tfrac{12}5,$$
with equality when $S$ is on segment $OA$.

__The minimum is attained.__ {{go:G3.1:turn|Directed angles}} show that $MN$ is parallel to the tangent of $\omega_2$ at $P$: both make with line $PA$ the angle $\measuredangle(BP,BA)$, by the tangent-chord angle in $\omega_2$ and the inscribed angles on chord $NA$ of $\omega_1$. So $OS$, perpendicular to $MN$, is parallel to the radius of $\omega_2$ to $P$, and $S$ is in the same direction from $O$ as $P$ is from $(5,0)$. The direction of $A$ is reached at $P=(5,0)+5\left(\frac35,\frac45\right)=(8,4)$, which is on the major arc, with $M$ and $N$ distinct from $A$ and $B$. So the minimum is $\frac{12}5$, and $a+b=17$.

At the midpoint $(10,0)$ of the arc both secants are tangent to $\omega_1$ and $S$ is the midpoint of $AB$, at distance $\frac{24}5$ from $A$; the minimum is elsewhere.

{{fig:review-pumac11}}`
    },
    "rv-cmimc21": {
      kind: "review", slug: "2021-cmimc-geometry-division-1-3", uses: ["G3.1", "G3.3"],
      answer: "3sqrt(14)", prompt: "Enter $BC$.",
      solution: String.raw`The circle $BIC$ is a known circle: it is centered at the midpoint $N$ of arc $BC$ of the circumcircle ({{go:G3.3:h-cmimc17|the incenter–excenter lemma}}). Its tangents at $B$ and $C$ are then easy to place, and $P$ turns out to be on the circumcircle.

__Where $P$ is.__ The tangents at $B$ and $C$ to a circle with center $N$ meet at $P$ with $\angle BPC=180^\circ-\angle BNC$. Since $ABNC$ is cyclic with $N$ opposite $A$, $\angle BNC=180^\circ-A$, so $\angle BPC=A$. The center $N$ is below $BC$ and the arc $BIC$ is above it, so $P$ is on $A$'s side of $BC$ ({{go:G3.1:chord|one chord, two vertices}}): $P$ is on the circumcircle, and $PB=PC$ makes it the midpoint of arc $BAC$.

__Ptolemy.__ Since $AB<AC$, the order on the circle is $B,A,P,C$. Let $PB=PC=x$ and $BC=a$. Ptolemy's theorem for $BAPC$ gives $AP\cdot BC+AB\cdot PC=AC\cdot BP$: $8a+10x=16x$, so $x=\frac{4a}3$.

__The law of cosines twice.__ In triangle $BPC$ the angle at $P$ is $A$: $a^2=2x^2(1-\cos A)$. In triangle $ABC$, $\cos A=\frac{356-a^2}{320}$. So
$$\begin{aligned}a^2=\frac{32a^2}9\cdot\frac{a^2-36}{320},\\a^2-36=90,\end{aligned}$$
and $a^2=126$, $BC=3\sqrt{14}$. (The triangle $10$, $16$, $3\sqrt{14}$ exists, since $6<3\sqrt{14}<26$.)

{{fig:review-cmimc21}}`
    },
    "rv-hmmt17n": {
      kind: "review", slug: "2017-hmmt-november-theme-8", uses: ["G3.7", "G3.10", "G3.11"],
      answer: "27sqrt(6)*pi/8", prompt: "Enter the volume.",
      solution: String.raw`A sum of squared distances to fixed points is a quadratic function with the same leading part as $n\,PG^2$: its level sets are spheres about the centroid. The region is a ball, and only its radius is needed.

__The identity.__ By the {{go:G3.10:center|weighted-center identity}} with four equal weights, for the centroid $G$ of the four stations $A_i$,
$$\sum PA_i^2=4\,PG^2+\sum GA_i^2.$$

__The constant.__ The {{go:G3.7:zero-sum|zero-sum identity}} gives $\sum_{i<j}A_iA_j^2=4\sum GA_i^2$, and the six distances are all $1$, so $\sum GA_i^2=\frac64=\frac32$. (Each $GA_i$ is the circumradius $\frac{\sqrt6}4$ of the regular tetrahedron, and $4\cdot\frac6{16}=\frac32$.)

__The ball.__ The condition $4PG^2+\frac32\le15$ is $PG^2\le\frac{27}8$, a ball of radius $\sqrt{27/8}=\frac{3\sqrt6}4$, with volume
$$\frac43\pi\left(\frac{3\sqrt6}4\right)^3=\frac43\pi\cdot\frac{162\sqrt6}{64}=\frac{27\sqrt6}8\pi.$$
The regular tetrahedron itself matters only through the one number $\frac32$.`
    },
    "rv-mmaths25": {
      kind: "review", slug: "2025-mmaths-individual-12", uses: ["G3.3", "G3.6"],
      answer: "314", prompt: "Enter $m+n$.",
      solution: String.raw`Two circles tangent at $P$ have their common tangent there as radical axis, and $BC$ is a chord of one and a tangent of the other: the point where the two lines meet has equal tangent lengths to both circles, which locates it on $BC$.

__The point on $BC$.__ Put $B=(0,0)$, $C=(14,0)$, $A=(5,12)$; then $s=21$, the incircle has center $I=(6,4)$ and radius $4$, and it touches $BC$ at $D=(6,0)$. Let the tangent at $P$ meet line $BC$ at $T=(t,0)$. On the {{go:G3.3:axis|radical axis}}, $TP^2=TB\cdot TC$ (power with respect to $\Gamma$) and $TP=TD$ (two tangents to $\omega$), so
$$\begin{aligned}(t-6)^2=t(t-14),\\t=-18.\end{aligned}$$

__The tangent line.__ The line $KL$ is the second tangent from $T$ to $\omega$, the reflection of $BC$ in line $TI$. Line $TI$ has slope $\frac4{24}=\frac16$, so the tangent has slope $\frac{2/6}{1-1/36}=\frac{12}{35}$: it is $y=\frac{12}{35}(x+18)$.

__The intersections.__ With $AB$, $y=\frac{12}5x$: $K=\left(3,\frac{36}5\right)$. With $AC$, $y=-\frac43(x-14)$: $36(x+18)=-140(x-14)$, so $L=\left(\frac{82}{11},\frac{96}{11}\right)$. Then
$$\begin{aligned}KL^2=\left(\tfrac{245}{55}\right)^2+\left(\tfrac{84}{55}\right)^2=\frac{67081}{3025},\\KL=\frac{259}{55},\end{aligned}$$
and $m+n=314$.

__A check.__ The incircle is the $A$-excircle of triangle $AKL$, so that triangle's perimeter is twice the tangent length from $A$, $2(s-a)=14$. Indeed $AK=13-\frac{39}5=\frac{26}5$ and $AL=15-\frac{120}{11}=\frac{45}{11}$, and $\frac{286+225+259}{55}=14$.

{{fig:review-mmaths25}}`
    },
    "rv-hmmt17f": {
      kind: "review", slug: "2017-hmmt-february-geometry-9", uses: ["G3.4", "G3.8"],
      answer: "21sqrt(15)/4", prompt: "Enter the area.",
      solution: String.raw`Centers of squares on the sides are quarter-turns of the sides about their midpoints, and quarter-turns are multiplication by $i$. Writing the three centers as complex numbers should relate the segments $AX$, $BY$, $CZ$ to the sides of $XYZ$.

__The centers.__ Take $ABC$ counterclockwise. The outward square on $BC$ lies to the right of the direction $B\to C$, so its center is $X=\frac{b+c}2-\frac i2(c-b)$; likewise $Y=\frac{c+a}2-\frac i2(a-c)$ and $Z=\frac{a+b}2-\frac i2(b-a)$.

__A quarter-turn.__ Then
$$\begin{aligned}y-z&=\frac{c-b}2-\frac i2(2a-b-c)\\&=i\left(\frac{b+c-2a}2-\frac i2(c-b)\right)\\&=i\,(x-a),\end{aligned}$$
so $YZ$ is $AX$ turned through $90^\circ$ ({{go:G3.8:tests|the perpendicular test}}): $YZ=AX$ and $YZ\perp AX$. In the same way $ZX=BY$ and $XY=CZ$.

__Heron.__ So $XYZ$ has sides $6$, $7$, $8$, and with $s=\frac{21}2$ its area is
$$\sqrt{\tfrac{21}2\cdot\tfrac92\cdot\tfrac72\cdot\tfrac52}=\frac{\sqrt{6615}}4=\frac{21\sqrt{15}}4.$$

__In transformations.__ The identity $y-z=i(x-a)$ says that a quarter-turn carries segment $AX$ onto segment $ZY$, so the two are related by a rotation through $90^\circ$ about some center ({{go:G3.4:direct|the map of one ordered segment onto another}}). Locating that center is unnecessary here: the lengths are all the problem asks for.

{{fig:review-hmmt17f}}`
    },
    "rv-pedal": {
      kind: "review", uses: ["G3.2", "G3.3", "G3.12"],
      problem: String.raw`Circles $\Gamma_1$ and $\Gamma_2$ have centers $O_1$ and $O_2$ with $O_1O_2=10$ and radii $5$ and $3$. Triangle $T_1$ is inscribed in $\Gamma_1$ and triangle $T_2$ in $\Gamma_2$. For a point $P$, let $\Delta_1$ be its pedal triangle with respect to $T_1$ (the feet of the perpendiculars from $P$ to the three side lines) and $\Delta_2$ its pedal triangle with respect to $T_2$. A point $P$ on segment $O_1O_2$ satisfies
$$100\cdot\frac{[\Delta_1]}{[T_1]}=36\cdot\frac{[\Delta_2]}{[T_2]},$$
where a ratio of areas counts as negative when the two triangles have opposite orientations. Find $O_1P$.`,
      answer: "29/5", prompt: "Enter $O_1P$.",
      solution: String.raw`The weights $100=4\cdot5^2$ and $36=4\cdot3^2$ are $4R^2$ for the two circles, which is exactly what turns a pedal area ratio into a power of a point. The condition should be a statement about powers, and equal powers mean the radical axis.

__Pedal areas are powers.__ By the {{go:G3.2:pedal|pedal area formula}}, $4R_1^2\frac{[\Delta_1]}{[T_1]}=R_1^2-O_1P^2$, and the same for $T_2$. So the condition says
$$25-O_1P^2=9-O_2P^2,$$
the two powers of $P$ are equal, and $P$ is on the {{go:G3.3:axis|radical axis}} of $\Gamma_1$ and $\Gamma_2$ ({{go:G3.12:twopedal|two pedal triangles}}). The triangles themselves do not matter.

__The point.__ With $O_1P=x$ and $O_2P=10-x$,
$$\begin{aligned}25-x^2=9-(10-x)^2=-91+20x-x^2,\\x=\frac{116}{20}=\frac{29}5.\end{aligned}$$
Here $P$ is outside both circles ($\frac{29}5>5$ and $\frac{21}5>3$), so both pedal triangles have the opposite orientation to their triangles and both sides of the equation are negative; the signed convention is what makes the equation hold.

The radical axis crosses the line of centers at the point found by subtracting the two circle equations, $x=\frac{d^2+R_1^2-R_2^2}{2d}$, the same computation.

{{fig:review-pedal}}`
    },
    "rv-smt19": {
      kind: "review", slug: "2019-smt-geometry-10", uses: ["G3.1", "G3.3"],
      answer: "26", prompt: "Enter $PM$.",
      solution: String.raw`The feet $D$ and $E$ lie on two well-known circles at once, and $P$ lies on their common chord $DE$. A point on a common chord has equal powers, so $PM$ will come from a power with respect to the circle about $M$.

__Two circles through $D$ and $E$.__ Since $\angle BDC=\angle BEC=90^\circ$, the points $B,C,D,E$ are on the circle with diameter $BC$: center $M$, radius $24$. Since $\angle ADH=\angle AEH=90^\circ$ for the orthocenter $H$, the points $A,D,E,H$ are on the circle with diameter $AH$ (an auxiliary circle, {{go:G3.1:chord|one chord, two vertices}}). Line $DE$ is their {{go:G3.3:axis|radical axis}}.

__The tangent.__ The line through $A$ parallel to $BC$ is perpendicular to the altitude $AH$, so it is tangent at $A$ to the circle with diameter $AH$. The power of $P$ with respect to that circle is therefore $PA^2=100$.

__The answer.__ $P$ is on the radical axis, so its power with respect to the circle about $M$ is also $100$:
$$\begin{aligned}PM^2-24^2=100,\\PM=\sqrt{676}=26.\end{aligned}$$
The answer does not depend on the triangle, as long as it is acute and $AP=10$.

{{fig:review-smt19}}`
    },
    "rv-aime24": {
      kind: "review", slug: "2024-aime-ii-12", uses: ["G3.6", "G3.10"],
      answer: "23", prompt: "Enter $p+q$.",
      solution: String.raw`A family of segments and a point that lies on only one of them: that is the question of how many members of a family pass through a point, as in {{go:G3.6:count|the restricted tangent family}}. The special point is where $\overline{AB}$ touches the envelope, and it can be found by asking when an equation in the parameter has a double root.

__The members through a point.__ The segment with $P=(\cos t,0)$ and $Q=(0,\sin t)$, $0<t<\frac\pi2$, is the part of the line $\frac x{\cos t}+\frac y{\sin t}=1$ in the first quadrant. So a point $(x,y)$ with $x,y>0$ is on that member exactly when
$$h(t)=\frac x{\cos t}+\frac y{\sin t}=1.$$
$\overline{AB}$ is the member $t=60^\circ$, so for $C$ on it, $h(60^\circ)=1$.

__Only one root.__ Both terms of $h$ are convex on $(0,\frac\pi2)$ and $h\to\infty$ at both ends, so $h=1$ has at most two roots. It has only $t=60^\circ$ exactly when $60^\circ$ is the minimum of $h$, that is, when $h'(60^\circ)=0$. Since $h'(t)=\frac{x\sin t}{\cos^2t}-\frac{y\cos t}{\sin^2t}$, this says
$$2\sqrt3\,x=\tfrac23\,y,\qquad y=3\sqrt3\,x.$$
With $2x+\frac{2y}{\sqrt3}=1$ (line $AB$), $8x=1$: $C=\left(\frac18,\frac{3\sqrt3}8\right)$, and $OC^2=\frac{1+27}{64}=\frac7{16}$. So $p+q=23$.

__The envelope.__ The same computation for a general $t$ gives the point of tangency $(\cos^3t,\sin^3t)$ of the member $t$ with the envelope $x^{2/3}+y^{2/3}=1$; at $t=60^\circ$ it is $C$. Every other point of $\overline{AB}$ lies on a second segment.

{{fig:review-aime24}}`
    },
    "rv-smt22": {
      kind: "review", slug: "2022-smt-geometry-10", uses: ["G3.3", "G3.6"],
      answer: "(240+180sqrt(2))*pi", prompt: "Enter the area.",
      solution: String.raw`Two circles through $K$ that are tangent must be tangent at $K$, and then their radical axis is the common tangent at $K$. A point with equal powers to both circles, found from the octagon's symmetry, then has a fixed tangent length to $K$.

__A point of equal power.__ Let lines $HA$ and $DC$ meet at $X$. The reflection of the octagon in the line through $X$ and its center swaps $A$ with $C$ and $H$ with $D$, so $XA=XC$ and $XH=XD$. The power of $X$ is $XA\cdot XH$ with respect to circle $HAK$ and $XC\cdot XD$ with respect to circle $DCK$: they are equal, so $X$ is on the {{go:G3.3:axis|radical axis}}.

__The locus.__ If the circles are tangent at $K$, the radical axis is their common tangent at $K$, so $XK$ is a tangent and $XK^2=XA\cdot XH$. Conversely, if $XK^2=XA\cdot XH$, then $XK$ is tangent at $K$ to circle $HAK$, and also to circle $DCK$, so the two circles are tangent at $K$. So $\mathcal K$ is the circle about $X$ with radius $\sqrt{XA\cdot XH}$ (a few points of it, where a triangle degenerates, need the convention in the statement), and the area is $\pi\,XA\cdot XH$.

__The lengths.__ Coordinates suited to the octagon: with side $s$ and $k=\frac{(1+\sqrt2)s}2$, take $A=(-\frac s2,k)$, $C=(k,\frac s2)$, $D=(k,-\frac s2)$, $H=(-k,\frac s2)$. Line $HA$ has slope $1$ and line $CD$ is $x=k$, so $X=(k,2k+\frac s2)$, and
$$\begin{aligned}XA=XC=2k=(1+\sqrt2)s,\\XH=XD=2k+s=(2+\sqrt2)s.\end{aligned}$$
So $XA\cdot XH=s^2(4+3\sqrt2)=60(4+3\sqrt2)$, and the area is $(240+180\sqrt2)\pi$.

{{fig:review-smt22}}`
    },
    "rv-pumac22": {
      kind: "review", slug: "2022-pumac-division-a-geometry-7", uses: ["G3.2", "G3.9"],
      hints: [
        String.raw`Invert in the incircle. What do the circle $AEF$ (which passes through $I$) and the circumcircle become?`
      ],
      answer: "629", prompt: "Enter $m+n$.",
      solution: String.raw`Circles through the incenter, and a product of distances along a line through $I$: inversion in the incircle turns circle $AEF$, which passes through $I$, into the line $EF$, and turns $XP\cdot IP$ into a power of a point.

__The images.__ Invert in the incircle (center $I$, radius $r$). The circle $AEF$ has diameter $AI$, since $\angle AEI=\angle AFI=90^\circ$, so it passes through $I$ and becomes the line $EF$ ({{go:G3.9:images|images of lines and circles}}). The inverse of $A$ is the midpoint of the chord of contact $EF$, and likewise for $B$ and $C$, so the circumcircle becomes the circle through the midpoints of the sides of $DEF$: the {{go:G3.2:nine|nine-point circle}} of $DEF$.

__Where $X$ goes.__ $X$ is on both circles, so its inverse $X'$ is on line $EF$ and on the nine-point circle of $DEF$, and is not the midpoint of $EF$ (that is $A$'s image). The nine-point circle meets $EF$ at its midpoint and at the foot of the altitude from $D$, so $X'$ is that foot. Also $X'$ is on ray $IX$ and on $EF$, so $X'=P$.

__The product.__ Since $IX\cdot IP=r^2$ and $P$ is inside the incircle, $XP=IX-IP$ and
$$XP\cdot IP=r^2-IP^2=PE\cdot PF,$$
the power of $P$ with respect to the incircle, read along chord $EF$.

__The numbers.__ Triangle $DEF$ has angles $90^\circ-\frac A2$, $90^\circ-\frac B2$, $90^\circ-\frac C2$ at $D$, $E$, $F$, and $DE=2(s-c)\sin\frac C2$, $DF=2(s-b)\sin\frac B2$. With $P$ the foot from $D$,
$$\begin{aligned}PE\cdot PF&=DE\sin\tfrac B2\cdot DF\sin\tfrac C2\\&=4(s-b)(s-c)\sin^2\tfrac B2\sin^2\tfrac C2.\end{aligned}$$
Here $s=9$, $s-b=3$, $s-c=4$, $\sin^2\frac B2=\frac{(s-a)(s-c)}{ac}=\frac8{35}$ and $\sin^2\frac C2=\frac{(s-a)(s-b)}{ab}=\frac17$, so $XP\cdot IP=48\cdot\frac8{245}=\frac{384}{245}$ and $m+n=629$.

{{fig:review-pumac22}}`
    },
    "rv-hmmt21": {
      kind: "review", slug: "2021-hmmt-february-geometry-8", uses: ["G3.1", "G3.10"],
      answer: "24200", prompt: "Enter the area.",
      solution: String.raw`Three vertices on two circles: two of them share a circle. The useful case is a leg that is a chord, and an auxiliary construction, the foot of the perpendicular from the center to that chord, turns the area into twice the area of a triangle at the center, which is easy to bound.

__Two vertices on one circle.__ Call that circle's center $O$ and radius $\rho$. If the two are the ends of the hypotenuse, the hypotenuse is a chord, at most $2\rho\le200$, and a right triangle with hypotenuse $h$ has area at most $\frac{h^2}4\le10000$.

__A leg as a chord.__ Otherwise the two are the right-angle vertex $R$ and a vertex $Q$; let $P$ be the third. The chord $RQ$ is perpendicular to $RP$, and its half-length is the projection of $\overrightarrow{RO}$ on the direction of $RQ$, which is the distance from $O$ to line $RP$. So
$$\begin{aligned}[PQR]&=\tfrac12\,RP\cdot RQ=RP\cdot d(O,RP)\\&=2[ORP]=OR\cdot OP\sin\angle ROP\\&\le\rho\cdot OP.\end{aligned}$$

__The bound.__ With $O$ the center of the circle of radius $100$, $OP\le100+71+71=242$ (the far end of the small circle), giving $24200$; $P$ on the large circle gives at most $100\cdot200$. With $O$ the center of the small circle, $OP\le71+200$, giving $71\cdot271=19241$. So the area is at most $24200$.

__Equality.__ Take $P$ at the far end of the small circle's diameter on the line of centers, $R$ on the large circle with $OR\perp OP$, and $Q$ the second point where the perpendicular to $RP$ at $R$ meets the large circle. Every inequality above is then an equality, so the largest area is $24200$. A bound is an answer only once a configuration attains it.

{{fig:review-hmmt21}}`
    },
    "rv-hmmt09": {
      kind: "review", slug: "2009-hmmt-february-geometry-10", uses: ["G3.5", "G3.6"],
      answer: "9", prompt: "Enter $BP$.",
      solution: String.raw`Three tangent lines and a chord of contact: the tangents at $A$ and $B$ meet at a point $T$, and $AB$ is the chord of contact from $T$ ({{go:G3.6:contact|the chord of contact}}). The line $ABP$ crosses all three sides of triangle $TDC$, which calls for Menelaus.

__Menelaus.__ The tangent lengths give $DA=DE=3$ and $CB=CE=2$, where $E$ is the point of tangency on $\ell$, and $TA=TB$. By {{go:G3.5:menelaus|Menelaus' theorem}} for triangle $TDC$ and the line through $A$, $B$, $P$,
$$\begin{aligned}\frac{TA}{AD}\cdot\frac{DP}{PC}\cdot\frac{CB}{BT}=1,\\\frac{DP}{PC}=\frac{AD}{CB}=\frac32.\end{aligned}$$

__The configuration.__ Let $O$ and $R$ be the center and radius. $A$ and $B$ are the reflections of $E$ in $OD$ and $OC$, so $\angle AOB=2\angle DOC$ and $AB=2R\sin\angle DOC$. Twice the area of triangle $ODC$ is $OD\cdot OC\sin\angle DOC=R\cdot DC$, so
$$AB=\frac{2R^2\,DC}{OD\cdot OC}<2\,DC,$$
since $OD,OC>R$. If $E$ were not between $D$ and $C$, then $DC=3-2=1$ and $AB<2$; but $AB=7$. So $E$ is between $D$ and $C$. Measure along $\ell$ from $E$, with $D=-3$ and $C=2$. Then $|x+3|=\frac32|x-2|$ gives $x=0$ or $x=12$, and $x=0$ is $E$, a point of the circle, which $P$ is not (line $AB$ meets the circle only at $A$ and $B$). So $P=12$: $PC=10$ and $PE=12$.

__The power of $P$.__ $PE^2=PB\cdot PA$: $144=PB(PB+7)$, so $(PB-9)(PB+16)=0$ and $BP=9$.

{{fig:review-hmmt09}}`
    },
    "rv-aime10": {
      kind: "review", slug: "2010-aime-ii-14", uses: ["G3.1", "G3.5"],
      answer: "7", prompt: "Enter $p+q+r$.",
      solution: String.raw`An angle that is twice another, with the right angle putting $C$ on a circle with center the midpoint $O$ of $AB$: extend $CP$ to the circle, so the doubled angle becomes a central angle and an isosceles triangle appears.

__An isosceles triangle.__ Let $\theta=\angle ACP$, so $\angle APC=2\theta$, and let $CP$ meet the circumcircle again at $D$. The inscribed angle $ACD=\theta$ makes the central angle $AOD=2\theta$. The vertical angle $BPD$ is also $2\theta$. Whichever side of $P$ the center $O$ is on, the triangle $OPD$ has equal angles at $O$ and $P$ (both $2\theta$, or both $180^\circ-2\theta$; this is where {{go:G3.1:turn|directed angles}} save a case split), so $PD=OD=2$.

__The product.__ By intersecting chords, $AP\cdot PB=CP\cdot PD=2$, and $AP+PB=4$, so $AP$ and $PB$ are $2\pm\sqrt2$.

__Which is which.__ In triangle $APC$, $\angle A+\theta+2\theta=180^\circ$ with $\angle A<45^\circ$, so $\theta>45^\circ>\angle PCB=90^\circ-\theta$. The {{go:G3.5:ratio|ratio lemma}} gives
$$\frac{AP}{PB}=\frac{CA\sin\theta}{CB\sin(90^\circ-\theta)}=\frac{CA}{CB}\tan\theta>1,$$
since $CA>CB$ and $\tan\theta>1$. So $\frac{AP}{PB}=\frac{2+\sqrt2}{2-\sqrt2}=3+2\sqrt2$, and $p+q+r=7$.

{{fig:review-aime10}}`
    },
    "rv-aime02": {
      kind: "review", slug: "2002-aime-ii-15", uses: ["G3.3", "G3.6"],
      answer: "282", prompt: "Enter $a+b+c$.",
      solution: String.raw`Two circles tangent to the same two lines are homothetic from the lines' crossing point, and their centers lie on the same angle bisector ({{go:G3.3:hom|where common tangents meet}}). One parameter, the slope of the bisector, then describes both circles, and the product of the radii is a product of roots.

__The circles.__ Let $k=\tan\frac\varphi2$, where $\tan\varphi=m$. A circle tangent to the $x$-axis and to $y=mx$, inside the angle that contains $(9,6)$, has center $\left(\frac rk,r\right)$. It passes through $(9,6)$ when
$$\begin{aligned}\left(9-\tfrac rk\right)^2+(6-r)^2=r^2,\\\frac{r^2}{k^2}-\left(\frac{18}k+12\right)r+117=0.\end{aligned}$$
Both circles satisfy this, so their radii are its two roots, with product $117k^2$.

__The slope.__ So $117k^2=68$, $k^2=\frac{68}{117}$, $1-k^2=\frac{49}{117}$, and
$$\begin{aligned}m=\frac{2k}{1-k^2}=\frac{234k}{49},\\k=\sqrt{\tfrac{68}{117}}=\frac{2\sqrt{221}}{39},\end{aligned}$$
so $m=\frac{12\sqrt{221}}{49}$ and $a+b+c=12+221+49=282$.

The coordinates were chosen to keep one tangent line as an axis ({{go:G3.6:rotate|turning the axes}} would do the same for any pair of lines); the second intersection of the circles is the reflection of $(9,6)$ in the bisector and plays no part.

{{fig:review-aime02}}`
    },
    "rv-cmimc18": {
      kind: "review", slug: "2018-cmimc-geometry-10", uses: ["G3.2", "G3.5"],
      hints: [
        String.raw`Find the distance from the circumcenter $O$ to the reflected excenter in terms of $R$, $r_a$ and $A$, starting from the distance $OI_a$.`
      ],
      answer: "128", prompt: "Enter the area.",
      solution: String.raw`A tangency between the circumcircle and a circle of radius $r_a$ is a statement about one distance from $O$, and the distance from $O$ to an excenter is known ({{go:G3.2:euler-ex|the excenter relation}}). Reflecting in $BC$ changes it by a computable amount, and the half-angle formulas finish.

__The reflected excenter.__ Let $J$ be the excenter opposite $A$ and $J'$ its reflection in $BC$. Let $n$ be the unit normal to $BC$ pointing toward $J$; then $J'=J-2r_an$, and the signed distances along $n$ from $BC$ are $r_a$ for $J$ and $-R\cos A$ for $O$. So
$$\begin{aligned}OJ'^2&=OJ^2-4r_a(r_a+R\cos A)+4r_a^2\\&=R^2+2Rr_a-4Rr_a\cos A.\end{aligned}$$

__The tangency.__ Internal tangency means $OJ'=R-r_a$: $R^2+2Rr_a-4Rr_a\cos A=R^2-2Rr_a+r_a^2$, so
$$r_a=4R(1-\cos A)=8R\sin^2\tfrac A2.$$

__The inradius.__ With $r_a=4R\sin\frac A2\cos\frac B2\cos\frac C2$ and $r=4R\sin\frac A2\sin\frac B2\sin\frac C2$,
$$r_a-r=4R\sin\tfrac A2\cos\tfrac{B+C}2=4R\sin^2\tfrac A2=\tfrac12r_a,$$
so $r_a=2r=8$ and $\sin^2\frac A2=\frac8{136}=\frac1{17}$, $\tan\frac A2=\frac14$.

__The area.__ From $r=(s-a)\tan\frac A2$ and $r_a=s\tan\frac A2$ ({{go:G3.5:half|the tangent half-angle substitution}}), $a\tan\frac A2=r_a-r=4$, so $a=16$, and $rs=r_a(s-a)$ gives $4s=8(s-16)$, $s=32$. The area is $rs=128$. Such a triangle exists: $b+c=48$, and with $\cos A=\frac{15}{17}$ the law of cosines gives $b,c=24\pm4\sqrt2$.

{{fig:review-cmimc18}}`
    },
    "rv-aime19": {
      kind: "review", slug: "2019-aime-ii-15", uses: ["G3.2", "G3.3"],
      answer: "574", prompt: "Enter $m+n$.",
      solution: String.raw`Feet of altitudes on a chord of the circumcircle: the power of each foot along the chord equals its power along a side, and the feet cut the sides in lengths $b\cos A$ and $c\cos A$. Three lengths on the chord give three equations.

__The equations.__ Let $AB=c$, $AC=b$ and $k=\cos A$. Then $AP=bk$, $PB=c-bk$, $AQ=ck$, $QC=b-ck$. The order on the line is $X,P,Q,Y$, so the powers of $P$ and $Q$ ({{go:G3.3:signed|signed products}}) give
$$\begin{aligned}bk(c-bk)=10\cdot40=400,\\ck(b-ck)=35\cdot15=525.\end{aligned}$$
Triangle $APQ$ is similar to $ACB$ with ratio $k$, so $PQ=ak=25$.

__Elimination.__ Let $u=bck$. Then $b^2k^2=u-400$ and $c^2k^2=u-525$. Multiplying the law of cosines by $k^2$:
$$\begin{aligned}625=a^2k^2=(u-400)+(u-525)-2uk^2,\\uk^2=u-775.\end{aligned}$$
Also $(b^2k^2)(c^2k^2)=u^2k^2$, so $(u-400)(u-525)=u(u-775)$, which gives $150u=210000$ and $u=1400$. Then $k^2=\frac{625}{1400}=\frac{25}{56}$ and
$$bc=\frac uk=1400\cdot\frac{\sqrt{56}}5=560\sqrt{14},$$
so $m+n=574$.

The similarity $APQ\sim ACB$ is the orthic-triangle fact behind the {{go:G3.2:orthic-perimeter|perimeter of the orthic triangle}}.

{{fig:review-aime19}}`
    },
    "rv-aime20b": {
      kind: "review", slug: "2020-aime-ii-15", uses: ["G3.1", "G3.5"],
      answer: "717", prompt: "Enter $XY^2$.",
      solution: String.raw`Projections of a point onto two sides form a quadrilateral with two right angles, so the angle at $T$ is $180^\circ-A$; and the tangent-chord angles give $TX$ and $TY$ as $16\sin C$ and $16\sin B$. Everything is then a function of the angles, and the condition becomes one equation in $\cos(B-C)$.

__Angle $A$.__ The tangent length is $TB=R\tan A$ and $BC=2R\sin A$, so $R\sin A=11$ and $R\tan A=16$: $\cos A=\frac{11}{16}$.

__The three lengths.__ $T$ is on the far side of $BC$ from $A$, and the tangent at $B$ makes angle $A$ with $BC$, so line $BT$ makes angle $180^\circ-(A+B)=C$ with line $AB$ ({{go:G3.1:turn|directed angles}} keep this right for either shape of the triangle). So $TX=16\sin C$, and likewise $TY=16\sin B$. In quadrilateral $AXTY$ the angles at $X$ and $Y$ are right, so $\angle XTY=180^\circ-A$ and
$$XY^2=TX^2+TY^2+2\,TX\cdot TY\cos A.$$

__One equation.__ Write $c=\cos(B-C)$. Then $\sin^2B+\sin^2C=1+\cos A\,c$ and $\sin B\sin C=\frac12(c+\cos A)$, so
$$\begin{aligned}TX^2+TY^2=256+176c,\\2\,TX\cdot TY\cos A=176c+121.\end{aligned}$$
The condition is $2(256+176c)+176c+121=1143$, so $528c=510$ and $c=\frac{85}{88}$. Then
$$XY^2=377+352c=377+340=717.$$

__A check.__ $X$ and $Y$ are on the circle with diameter $AT$, so $XY=AT\sin A$; with the triangle found, $AT^2\sin^2A=717$ as well.

{{fig:review-aime20b}}`
    },
    "rv-aime21": {
      kind: "review", slug: "2021-aime-ii-14", uses: ["G3.1", "G3.2"],
      answer: "592", prompt: "Enter $m+n$.",
      solution: String.raw`Two right angles at $G$, one from the given perpendicular and one from the tangent at $A$, and a third at the midpoint $M$ of $BC$: the points come in concyclic pairs on circles with diameters $XO$ and $YO$, and the angle $XOY$ splits into two inscribed angles.

__Two circles.__ $\angle XAO=90^\circ$ (tangent) and $\angle XGO=90^\circ$, so $A$ and $G$ are on the circle with diameter $XO$. $\angle YGO=90^\circ$ and $\angle YMO=90^\circ$, so $G$ and $M$ are on the circle with diameter $YO$. With {{go:G3.1:turn|directed angles}},
$$\begin{aligned}\measuredangle(OX,OY)&=\measuredangle(OX,OG)+\measuredangle(OG,OY)\\&=\measuredangle(AX,AG)+\measuredangle(MG,MY)\\&=\measuredangle(AX,AM)+\measuredangle(AM,BC)\\&=\measuredangle(AX,BC),\end{aligned}$$
using that $G$ is on the median $AM$.

__The tangent and $BC$.__ The tangent at $A$ makes angle $C$ with $AB$, and $AB$ makes angle $B$ with $BC$, so the tangent meets $BC$ at angle $B-C$. So $\angle XOY$ is $11t$ or $180^\circ-11t$, where $B=13t$ and $C=2t$.

__The angles.__ $17t=11t$ is impossible, so $17t=180^\circ-11t$ and $t=\frac{45}7$. Then $B=\frac{585}7^\circ$, $C=\frac{90}7^\circ$ and $\angle BAC=180^\circ-15t=\frac{585}7^\circ$, all acute. So $m+n=592$.

{{fig:review-aime21}}`
    },
    "rv-aime18": {
      kind: "review", slug: "2018-aime-ii-14", uses: ["G3.5", "G3.6"],
      hints: [
        String.raw`The tangents at $X$ and $Y$ are $BC$ and $PQ$. Where do they meet, and why is that point on line $EF$, where $E$ and $F$ are the other touch points?`,
        String.raw`The incircle is an excircle of triangle $APQ$. What is that triangle's perimeter?`
      ],
      answer: "227", prompt: "Enter $m+n$.",
      solution: String.raw`The chord $XY$ lies on a line through $A$, and $A$'s polar is $EF$: by La Hire, the pole of $XY$, where the tangents at $X$ and $Y$ meet, is on $EF$. So $BC$, $PQ$ and $EF$ are concurrent, and two applications of Menelaus give $AQ$ in terms of $BC$.

__Three concurrent lines.__ Let the incircle touch $CA$ at $E$ and $AB$ at $F$. The {{go:G3.6:polar|polar}} of $A$ is $EF$. Line $XY$ passes through $A$, so its pole $Z$ is on the polar of $A$, that is, on $EF$. The pole of $XY$ is where the tangents at $X$ and $Y$ meet: lines $BC$ and $PQ$. So $BC$, $PQ$ and $EF$ meet at $Z$.

__Menelaus twice.__ Let $a=BC$; then $s-8=\frac{a-1}2$, $s-7=\frac{a+1}2$, and $AE=AF$. By {{go:G3.5:menelaus|Menelaus}} for line $FEZ$, $\frac{BZ}{ZC}=\frac{FB}{CE}=\frac{a-1}{a+1}$. For line $PQZ$, with $q=AQ$,
$$\begin{aligned}\frac34\cdot\frac{a-1}{a+1}\cdot\frac{8-q}q=1,\\q=\frac{24(a-1)}{7a+1}.\end{aligned}$$

__The perimeter.__ The incircle is the $A$-excircle of triangle $APQ$, so $AP+PQ+QA=2\,AF=2(s-a)=15-a$, and $PQ=12-a-q$. The law of cosines in $APQ$, with $\cos A=\frac{113-a^2}{112}$, gives
$$(12-a-q)^2=9+q^2-\frac{6q(113-a^2)}{112}.$$
Substituting $q$ and clearing denominators leaves $(a-15)(a+1)(5a-33)(7a+1)=0$. The side $a=15$ would flatten the triangle ($7+8=15$), so $a=\frac{33}5$ and
$$AQ=\frac{24\cdot\frac{28}5}{\frac{231}5+1}=\frac{672}{236}=\frac{168}{59},$$
so $m+n=227$.

{{fig:review-aime18}}`
    },
    "rv-aime20": {
      kind: "review", slug: "2020-aime-i-15", uses: ["G3.3", "G3.8"],
      hints: [
        String.raw`With the circumcenter at $0$, the orthocenter is $a+b+c$. Where is the center of circle $HBC$, and so what is the tangent at $H$ perpendicular to?`,
        String.raw`Put $A$ on the positive real axis. The chord $XY$ is then vertical; what do $HX=2$, $HY=6$ and $HA=3$ say about the coordinates of $H-a=b+c$?`
      ],
      answer: "58", prompt: "Enter $m+n$.",
      solution: String.raw`The circle $HBC$ is the reflection of the circumcircle in $BC$, and in complex numbers with the circumcenter at $0$ its center is $b+c$, so the radius to $H=a+b+c$ is the vector $a$. That puts the chord $XY$ perpendicular to $OA$, and the given lengths become coordinates.

__The chord.__ With $|a|=|b|=|c|=R$, the reflection of $0$ in $BC$ is $b+c$, the center of circle $HBC$ ({{go:G3.8:orth|the orthocenter}}). The tangent at $H$ is perpendicular to $H-(b+c)=a$, so $XY$ is the chord of the circumcircle through $H$ perpendicular to $OA$.

__Coordinates.__ Take $a=R$ on the positive real axis and write $b+c=w+vi$, so $H=(R+w)+vi$ and the chord is the vertical line $x=R+w$. Its half-length is $\frac{2+6}2=4$, and $H$ is $2$ from its midpoint, so $|v|=2$, and the half-chord at distance $|R+w|$ from $O$ gives
$$R^2-(R+w)^2=16.$$
Also $HA=|b+c|=3$, so $w^2+4=9$ and $w^2=5$. Then $2Rw+w^2=-16$ gives $w=-\sqrt5$ and $R=\frac{21}{2\sqrt5}$, $R^2=\frac{441}{20}$. (As a check, the power of $H$ is $R^2-|H|^2=HX\cdot HY=12$.)

__The angles.__ $AH=2R\cos A=3$, so $\cos A=\frac{3}{2R}=\frac{\sqrt5}7$ and $\sin A=\frac{2\sqrt{11}}7$. And $w=\operatorname{Re}(b+c)=R(\cos2C+\cos2B)=-2R\cos A\cos(B-C)$, so $\cos(B-C)=\frac{\sqrt5}3$.

__The area.__ $\sin B\sin C=\frac12\left(\cos(B-C)+\cos A\right)=\frac12\cdot\frac{10\sqrt5}{21}=\frac{5\sqrt5}{21}$, and
$$\begin{aligned}[ABC]&=2R^2\sin A\sin B\sin C\\&=2\cdot\frac{441}{20}\cdot\frac{2\sqrt{11}}7\cdot\frac{5\sqrt5}{21}=3\sqrt{55},\end{aligned}$$
so $m+n=58$.

{{fig:review-aime20}}`
    }
  }
};
