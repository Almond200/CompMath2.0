// Geometry II: the volume review set, "Geometry II Review" (curriculum/batches/B6-geometry-ii-review.md §5.5).
// Its Review Problems are not a fifteenth chapter: each needs ideas from at least two chapters ("uses",
// never shown on the page), they come in mixed order, and only the hardest carry a hint. Archive problems
// are ones no chapter places (curriculum/packets/G2-review.md lists them); the others are our own.
// tools/curriculum/check-matter.cjs checks the set, and tools/curriculum/verify/g2_review.py every answer.
window.MATH_CURRICULUM_REVIEW = window.MATH_CURRICULUM_REVIEW || {};
window.MATH_CURRICULUM_REVIEW["geometry-2"] = {
  title: "Geometry II Review",
  intro: String.raw`These problems review the whole book. Each needs ideas from at least two chapters, and nothing says which: deciding what a problem calls for is part of the work, as in a contest. They come in mixed order, roughly easier first. Every solution says what signaled its method, and many compare a second route. Only the hardest problems have a hint.`,
  order: [
    "rv-ships", "rv-hmmt07", "rv-amc09", "rv-pumac08", "rv-chmmc12", "rv-amc21sp", "rv-polar-tri",
    "rv-lehigh26", "rv-hmmt14", "rv-chmmc22", "rv-amc26", "rv-focal", "rv-amc06", "rv-aime96",
    "rv-cube", "rv-amc12", "rv-pumac12", "rv-amc21", "rv-ellipse", "rv-hmmt24", "rv-aime10",
    "rv-bmt25", "rv-aime95d", "rv-bmt24", "rv-aime95c", "rv-aime21", "rv-amc17"
  ],
  items: {
    "rv-ships": {
      kind: "review", uses: ["G2.10", "G2.6"],
      problem: String.raw`At noon ship $A$ is at $(0,0)$ and ship $B$ is at $(20,0)$, in kilometers. Ship $A$ sails with velocity $(3,4)$ and ship $B$ with velocity $(-1,2)$, in kilometers per hour. Find the smallest distance between the ships.`,
      answer: "4sqrt(5)", prompt: "Enter the distance.",
      solution: String.raw`Two moving points on one clock: parametrize both with the same $t$ (Section G2.10.5) and study the vector from one to the other.

__The distance.__ After $t$ hours, $A=(3t,4t)$ and $B=(20-t,2t)$, so $B-A=(20-4t,\,-2t)$ and
$$\begin{aligned}|B-A|^2&=(20-4t)^2+4t^2\\&=20t^2-160t+400\\&=20(t-4)^2+80.\end{aligned}$$
The least value is $80$, at $t=4$ (4 p.m., with $A=(12,16)$ and $B=(16,8)$), so the smallest distance is $\sqrt{80}=4\sqrt5$.

__From ship $A$.__ In ship $A$'s frame, $B$ starts at $(20,0)$ and moves with the relative velocity $(-4,-2)$, along the line $x-2y=20$, and the closest approach is the distance from the origin to that line: $\frac{|-20|}{\sqrt{1+4}}=4\sqrt5$ ({{go:G2.6:thm-point-line|distance from a point to a line}}). This route gives the distance without the time.`
    },
    "rv-hmmt07": {
      kind: "review", slug: "2007-hmmt-february-geometry-7", uses: ["G2.3", "G2.5", "G2.7"],
      answer: "8", prompt: "Enter the length.",
      solution: String.raw`Two equal sides around a $60^\circ$ angle make an equilateral triangle, so a diagonal is known; and two given sides with a known diagonal give an angle, which may make the quadrilateral cyclic.

__The diagonal $AC$.__ Triangle $ABC$ has $AB=BC=7$ and $\angle B=60^\circ$, so it is equilateral and $AC=7$.

__The angle at $D$.__ By the {{go:G2.7:thm-loc|law of cosines}} in triangle $ACD$, $49=9+25-30\cos D$, so $\cos D=-\frac12$ and $\angle D=120^\circ$. Then $\angle B+\angle D=180^\circ$, and $ABCD$ is cyclic ({{go:G2.3:thm-opp-converse|opposite-angle test}}).

__Ptolemy.__ By {{go:G2.5:thm-ptolemy|Ptolemy's theorem}}, $AC\cdot BD=AB\cdot CD+BC\cdot AD$, that is, $7\,BD=35+21=56$, so $BD=8$.

__A shortcut.__ The point $D$ is on arc $AC$ of the circumcircle of the equilateral triangle $ABC$, so $BD=DA+DC=3+5=8$ at once ({{go:G2.5:cor-equilateral|a point on the arc}}). Without the cyclic quadrilateral, the law of cosines in triangles $ABD$ and $CBD$ would need the unknown angles at $B$.`
    },
    "rv-amc09": {
      kind: "review", slug: "2009-amc-12a-22", uses: ["G2.1", "G2.14"],
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`"Cuts into two congruent solids" puts the plane through the center, and the octahedron's symmetry predicts a regular polygon.

__The cross-section.__ Two opposite faces of a regular octahedron are parallel, and the plane halfway between them passes through the center. Each of the six faces that meet neither of the two chosen faces has one edge on each side of the plane, and the plane, halfway between the two parallel faces, cuts it along the midline joining the midpoints of those two edges. The midline is half an edge, $\frac12$. So the cross-section is a hexagon with six sides $\frac12$, and the octahedron's symmetry (a rotation through $60^\circ$ about the axis through the two face centers, followed by the reflection in the plane) carries it onto itself, so it is regular.

__The area.__ A regular hexagon of side $s$ has area $\frac{3\sqrt3}2s^2$ ({{go:G2.1:thm-hex|the regular hexagon}}), so the area is $\frac{3\sqrt3}2\cdot\frac14=\frac{3\sqrt3}8$, and $a+b+c=3+3+8=14$, choice (E).

__A check in coordinates.__ Place the vertices at $(\pm1,0,0)$, $(0,\pm1,0)$, $(0,0,\pm1)$ (edge $\sqrt2$). The faces $x+y+z=\pm1$ are opposite, and the plane $x+y+z=0$ meets the edges at points such as $\left(\frac12,-\frac12,0\right)$, six of them, at distance $\frac{\sqrt2}2$ from each neighbor: half an edge, as claimed.`
    },
    "rv-pumac08": {
      kind: "review", slug: "2008-pumac-division-a-geometry-4", uses: ["G2.6", "G2.9"],
      answer: "12", prompt: "Enter the number of pairs.",
      solution: String.raw`A sum of distances to the two points $F_1=(5,5)$ and $F_2=(-5,-5)$ is the quantity that defines an ellipse with those foci ({{go:G2.9:thm-ellipse|the ellipse}}). So the question asks how many points of the circle $x^2+y^2=200$ lie on the confocal ellipses whose sums are whole numbers.

__The range of the sum.__ Let $S=PF_1+PF_2$ for $P$ on the circle, of radius $10\sqrt2$; the foci are inside it, at distance $5\sqrt2$ from the center $O$. With $k=\overrightarrow{OP}\cdot\overrightarrow{OF_1}$,
$$\begin{aligned}PF_1^2&=200+50-2k=250-2k,\\PF_2^2&=250+2k,\end{aligned}$$
so $S^2=500+2\sqrt{250^2-4k^2}$. As $P$ goes around the circle, $k=100\cos\varphi$, where $\varphi$ is the angle between $OP$ and $OF_1$. The sum is smallest, $S^2=800$, where $k=\pm100$ (at $(10,10)$ and $(-10,-10)$, on the line of the foci), and largest, $S^2=1000$, where $k=0$ (at $(10,-10)$ and $(-10,10)$). So $20\sqrt2\le S\le10\sqrt{10}$, about $28.3\le S\le31.6$.

__Counting.__ On each of the four quarter-arcs between those extreme points, $|k|$ moves steadily between $0$ and $100$, so $S$ moves steadily between its extremes and takes each value strictly between them exactly once. The whole numbers in the range are $29$, $30$ and $31$, all strictly inside. Each is taken at $4$ points, so there are $3\cdot4=12$ ordered pairs.

__Another view.__ The ellipse with foci $F_1$, $F_2$ and sum $S$ is centered at $O$ and symmetric in both axes of the configuration, like the circle; when $20\sqrt2<S<10\sqrt{10}$, its vertices on the line of the foci are outside the circle (at distance $\frac S2>10\sqrt2$ from $O$) and its co-vertices inside (at distance $\sqrt{\frac{S^2}4-50}<10\sqrt2$), so it crosses the circle once in each quarter: $4$ points again.`
    },
    "rv-chmmc12": {
      kind: "review", slug: "2012-chmmc-spring-individual-7", uses: ["G2.12", "G2.14"],
      answer: "48pi/7", prompt: "Enter the volume.",
      solution: String.raw`Two cones on one axis: every cross-section perpendicular to the axis is a pair of concentric disks, and each radius changes in proportion to the distance from its apex (each cone is a union of dilations of its base about its apex).

__Where the cones cross.__ At distance $x$ from $A$ along $AB$ (with $0\le x\le7$), the first cone has radius $\frac47x$ and the second, whose apex is $B$, has radius $\frac37(7-x)$. The common region's cross-section is the smaller disk. The radii are equal when $4x=21-3x$, that is, $x=3$, where the radius is $\frac{12}7$.

__The volume.__ For $x\le3$ the smaller disk is the first cone's, and for $x\ge3$ the second's. So the common region is two cones on one base of radius $\frac{12}7$, with apexes $A$ and $B$ and heights $3$ and $4$. Its volume is
$$\tfrac13\pi\left(\tfrac{12}7\right)^2(3+4)=\tfrac13\pi\cdot\tfrac{144}{49}\cdot7=\tfrac{48\pi}7.$$`
    },
    "rv-amc21sp": {
      kind: "review", slug: "2021-spring-amc-12b-11", uses: ["G2.5", "G2.6"],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`A cevian whose foot divides a known side in a known ratio: {{go:G2.5:thm-stewart|Stewart's theorem}} gives its length. Each trapezoid is a pair of parallel lines through the ends of a crossing, so similar triangles at $P$ place $D$ and $E$ on line $BP$.

__The cevian.__ $AP=5$ and $PC=10$. By Stewart's theorem for the cevian $BP$ of triangle $ABC$,
$$13^2\cdot10+14^2\cdot5=15\,(BP^2+5\cdot10),$$
that is $2670=15\,BP^2+750$, so $BP^2=128$ and $BP=8\sqrt2$.

__The two points.__ With $D$ on line $BP$, the trapezoid $ABCD$ has $AD\parallel BC$ or $CD\parallel AB$, and each choice gives one point. If $AD\parallel BC$, triangles $PAD$ and $PCB$ are similar with ratio $PA:PC=1:2$, and since $P$ lies between $A$ and $C$ it also lies between $B$ and $D$: $PD=\frac12PB=4\sqrt2$. If $CE\parallel AB$, triangles $PCE$ and $PAB$ are similar with ratio $PC:PA=2$, so $P$ lies between $B$ and $E$ and $PE=2PB=16\sqrt2$. Both points are beyond $P$, so $DE=16\sqrt2-4\sqrt2=12\sqrt2$, choice (D).

__In coordinates.__ With $B=(0,0)$, $C=(14,0)$ and $A=(5,12)$, the point $P=A+\frac13(C-A)=(8,8)$, and line $BP$ is $y=x$. The parallel to $BC$ through $A$ is $y=12$, which gives $D=(12,12)$; the parallel to $AB$ through $C$ is the line of points $(14+5s,\,12s)$, which meets $y=x$ at $s=2$, giving $E=(24,24)$. So $DE=12\sqrt2$ again. Here the coordinates are as quick as Stewart's theorem, because the $13$–$14$–$15$ triangle has integer coordinates; with other sides, Stewart's theorem is the shorter route.`
    },
    "rv-polar-tri": {
      kind: "review", uses: ["G2.11", "G2.7", "G2.13"],
      problem: String.raw`In polar coordinates, $A=\left(2,\frac\pi{12}\right)$, $B=\left(4,\frac{5\pi}{12}\right)$ and $C=\left(6,\frac{3\pi}4\right)$. Find the area of triangle $ABC$.`,
      answer: "5sqrt(3)", prompt: "Enter the area.",
      solution: String.raw`Polar coordinates give, for free, the distance of each vertex from the pole and the angle between any two of them. So triangles with a vertex at the pole are easy: $[OPQ]=\frac12r_1r_2\sin(\theta_2-\theta_1)$ ({{go:G2.7:thm-sinarea|sine area formula}}).

__Three triangles at the pole.__ With signed areas ({{go:G2.13:thm-det|signed area}}), $[ABC]=[OAB]+[OBC]+[OCA]$ for any point $O$, and a triangle at the pole has signed area $\frac12r_1r_2\sin(\theta_2-\theta_1)$, positive when the turn from the first vertex to the second is counterclockwise. The directions increase by $\frac\pi3$ from $A$ to $B$ and from $B$ to $C$, so
$$\begin{aligned}[OAB]&=\tfrac12\cdot2\cdot4\sin\tfrac\pi3=2\sqrt3,\\ [OBC]&=\tfrac12\cdot4\cdot6\sin\tfrac\pi3=6\sqrt3,\\ [OCA]&=\tfrac12\cdot6\cdot2\sin\left(-\tfrac{2\pi}3\right)=-3\sqrt3,\end{aligned}$$
and $[ABC]=2\sqrt3+6\sqrt3-3\sqrt3=5\sqrt3$. In pictures: the pole lies outside the triangle, beyond side $AC$, and the triangle is quadrilateral $OABC$ minus triangle $OAC$.

__A check with the side lengths.__ The {{go:G2.11:thm-polar-distance|polar distance}} formula, the law of cosines at the pole, gives
$$\begin{aligned}AB^2&=4+16-16\cos\tfrac\pi3=12,\\ BC^2&=16+36-48\cos\tfrac\pi3=28,\\ CA^2&=4+36-24\cos\tfrac{2\pi}3=52.\end{aligned}$$
Then {{go:G2.7:thm-heron|Heron's formula}} in the form $16K^2=2(a^2b^2+b^2c^2+c^2a^2)-(a^4+b^4+c^4)$ gives $16K^2=2\cdot2416-3632=1200$, so $K^2=75$ and $K=5\sqrt3$.`
    },
    "rv-lehigh26": {
      kind: "review", slug: "2026-lehigh-math-contest-22", uses: ["G2.1", "G2.12"],
      answer: "(7-3sqrt(5))/2", prompt: "Enter the area.",
      solution: String.raw`The inner pentagon is regular and its sides lie along the diagonals, so its area is the outer area times the square of a ratio of lengths (Section G2.12.5); in a regular pentagon every such ratio is a power of the golden ratio $\varphi=\frac{1+\sqrt5}2$ ({{go:G2.1:thm-golden|the regular pentagon}}).

__The side of the inner pentagon.__ Let the pentagon be $ABCDE$ with side $s$, so each diagonal is $\varphi s$. The diagonal $BE$ meets $AC$ at $P$ and $AD$ at $P'$. In triangle $AEP$, $\angle EAP=\angle EAC=72^\circ$ and $\angle AEP=\angle AEB=36^\circ$, so $\angle APE=72^\circ$ and $EP=EA=s$. Hence $BP=\varphi s-s=\frac s\varphi$, and by symmetry $EP'=\frac s\varphi$ too. The inner side is
$$\begin{aligned}PP'&=\varphi s-\frac{2s}\varphi=s\left(\varphi-2(\varphi-1)\right)\\&=(2-\varphi)s=\frac{s}{\varphi^2},\end{aligned}$$
using $\frac1\varphi=\varphi-1$ and $\varphi^2=\varphi+1$.

__The area.__ The inner pentagon is a regular pentagon scaled by $\frac1{\varphi^2}$, so its area is $\frac1{\varphi^4}$ of the outer one:
$$\begin{aligned}\frac1{\varphi^4}&=(2-\varphi)^2=\left(\frac{3-\sqrt5}2\right)^2\\&=\frac{14-6\sqrt5}4=\frac{7-3\sqrt5}2\approx0.146.\end{aligned}$$`
    },
    "rv-hmmt14": {
      kind: "review", slug: "2014-hmmt-november-general-6", uses: ["G2.8", "G2.12"],
      answer: "3sqrt(14)/5", prompt: "Enter the length.",
      solution: String.raw`Two lines through $X$ parallel to two sides make a parallelogram $CMXN$, and the angle bisector from $C$ is its diagonal, so the parallelogram is a rhombus; the other diagonal $MN$ is then perpendicular to the known one.

__The pieces.__ By the {{go:G2.8:thm-bisector|angle bisector theorem}}, $\frac{AX}{XB}=\frac{CA}{CB}=\frac46$, so $AX=2$ and $XB=3$. The parallels give similar triangles (dilations about $B$ and about $A$): $XM=\frac{XB}{AB}\cdot AC=\frac35\cdot4=\frac{12}5$ and $XN=\frac{AX}{AB}\cdot BC=\frac25\cdot6=\frac{12}5$. So $CMXN$ is a rhombus with side $\frac{12}5$, as the bisector predicted.

__The diagonals.__ The {{go:G2.8:thm-bislength|bisector length}} is $CX^2=ab\left(1-\frac{c^2}{(a+b)^2}\right)=24\left(1-\frac{25}{100}\right)=18$. The diagonals of a rhombus are perpendicular and bisect each other, so $CX^2+MN^2=4\cdot\left(\frac{12}5\right)^2$, that is, $MN^2=\frac{576}{25}-18=\frac{126}{25}$ and $MN=\frac{3\sqrt{14}}5$.

__Without the bisector length.__ Opposite sides of the parallelogram are equal, so $CM=XN=\frac{12}5$ and $CN=XM=\frac{12}5$, and the law of cosines in triangle $CMN$, with $\cos C=\frac{36+16-25}{48}=\frac9{16}$, gives $MN^2=2\cdot\frac{144}{25}\left(1-\frac9{16}\right)=\frac{126}{25}$ without the bisector length.`
    },
    "rv-chmmc22": {
      kind: "review", slug: "2022-chmmc-individual-3", uses: ["G2.8", "G2.14"],
      answer: "448/3", prompt: "Enter the sum.",
      solution: String.raw`A sphere touching both bases and all three side faces of a right prism has its center above the incenter of the base, its radius equal to the inradius, and the prism's height equal to the sphere's diameter.

__The prism.__ The base $13$–$14$–$15$ has area $84$ and semiperimeter $21$, so its inradius is $r=\frac{84}{21}=4$ (Section G2.8.1). The sphere has radius $4$ and the prism has height $8$.

__The plane.__ A plane parallel to the face through $YZ$, at distance $d$ from the sphere's center, cuts the sphere in a circle of radius $\sqrt{16-d^2}$; area $15\pi$ gives $d=1$. The center is $4$ from that face, so the plane is at distance $t=3$ or $t=5$ from it, and both cut the prism.

__The cross-sections.__ The altitude from $X$ to $YZ$ is $\frac{2\cdot84}{14}=12$. At distance $t$ from $YZ$, the plane meets the base triangle in a segment parallel to $YZ$ of length $14\cdot\frac{12-t}{12}$ (similar triangles at $X$), and the prism in a rectangle of that width and height $8$:
$$t=3:\ 8\cdot\tfrac{21}2=84,\qquad t=5:\ 8\cdot\tfrac{49}6=\tfrac{196}3.$$
The sum is $84+\frac{196}3=\frac{448}3$.`
    },
    "rv-amc26": {
      kind: "review", slug: "2026-amc-12b-20", uses: ["G2.6", "G2.9"],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`An equation between a sine and a cosine becomes an equation between two angles, and the angles here are $x^2$ and $y^2$: the curves will be ones whose equations are linear in $x^2$ and $y^2$, which are circles, ellipses and hyperbolas centered at the origin.

__Solving.__ $\sin(x^2)=\cos\left(\frac\pi2-x^2\right)$, and $\cos u=\cos v$ exactly when $u=\pm v+2\pi k$ for an integer $k$. So the equation says $\frac\pi2-x^2=\pm y^2+2\pi k$.

- With $+$: $x^2+y^2=\frac\pi2-2\pi k$, a circle centered at the origin whenever the right side is positive, that is, for $k\le0$: radii $\sqrt{\frac\pi2+2\pi n}$ for $n=0,1,2,\dots$, infinitely many concentric circles.
- With $-$: $x^2-y^2=\frac\pi2-2\pi k$. The right side is never $0$, so each is a hyperbola ({{go:G2.9:thm-hyperbola|the hyperbola}}): opening left and right for $k\le0$, up and down for $k\ge1$, again infinitely many.

So the graph is infinitely many concentric circles and infinitely many hyperbolas, choice (D). Choice (C) lists the circles but misses the hyperbolas; a point such as $x=\sqrt{\pi/2},\,y=0$ lies on both families.`
    },
    "rv-focal": {
      kind: "review", uses: ["G2.11", "G2.9"],
      problem: String.raw`A chord of the curve $r=\dfrac{6}{2-\cos\theta}$ passes through the pole, which divides it into two pieces. One piece has length $4$. Find the length of the chord.`,
      answer: "32/5", prompt: "Enter the length.",
      solution: String.raw`A polar equation $r=\frac{ed}{1\pm e\cos\theta}$ is a conic with a focus at the pole (Section G2.11.5), and a chord through the pole is a focal chord, whose two pieces satisfy $\frac1{r_1}+\frac1{r_2}=\frac2{ed}$.

__The conic.__ Dividing by $2$, $r=\frac{3}{1-\frac12\cos\theta}$: an ellipse with $e=\frac12$ and $ed=3$. A chord through the pole is made of the radii in the directions $\theta$ and $\theta+\pi$, and
$$\begin{aligned}\frac1{r(\theta)}+\frac1{r(\theta+\pi)}&=\frac{1-\frac12\cos\theta}3+\frac{1+\frac12\cos\theta}3\\&=\frac23.\end{aligned}$$

__The chord.__ With $r_1=4$, $\frac1{r_2}=\frac23-\frac14=\frac5{12}$, so $r_2=\frac{12}5$ and the chord is $4+\frac{12}5=\frac{32}5$. (Both pieces are possible: $r$ runs from $2$ to $6$; the piece $4$ is in the directions with $\cos\theta=\frac12$.)

__In Cartesian coordinates.__ $2r=6+r\cos\theta$ gives $4(x^2+y^2)=(x+6)^2$, that is, $\frac{(x-2)^2}{16}+\frac{y^2}{12}=1$, an ellipse with $a=4$, $c=2$ and a focus at the origin ({{go:G2.9:thm-ellipse|the ellipse}}). The point of the chord at distance $4$ is $(2,2\sqrt3)$, the line through it and the origin is $y=\sqrt3x$, and substituting gives $15x^2-12x-36=0$, with roots $2$ and $-\frac65$; the second point $\left(-\frac65,-\frac{6\sqrt3}5\right)$ is at distance $\frac{12}5$. The polar route needs no quadratic.`
    },
    "rv-amc06": {
      kind: "review", slug: "2006-amc-12a-19", uses: ["G2.6", "G2.12"],
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`The circles have radii $4$ and $9$ and their centers have $y$-coordinates $4$ and $9$: both touch the $x$-axis, which is therefore one common external tangent. The external tangents meet at the external center of similarity (Section G2.12.1), so that point is on the $x$-axis.

__The center of similarity.__ The dilation with factor $\frac94$ that sends the first circle to the second has a fixed point $X$ with $X+\frac94\big((2,4)-X\big)=(14,9)$, so $X=\left(-\frac{38}5,0\right)$.

__The second tangent.__ It is the reflection of the $x$-axis in the line $XO_1$ of centers, whose slope is $\frac{4}{2+38/5}=\frac5{12}$. So it makes twice that angle with the $x$-axis: $m=\frac{2\cdot\frac5{12}}{1-\frac{25}{144}}=\frac{120}{119}$, and $b=m\cdot\frac{38}5=\frac{120\cdot38}{119\cdot5}=\frac{912}{119}$, choice (E).

__With the distance formula.__ Write the tangent as $mx-y+b=0$. Its distances to the centers equal the radii ({{go:G2.6:thm-point-line|distance from a point to a line}}), with both centers on the same side: $2m-4+b=4\sqrt{1+m^2}$ and $14m-9+b=9\sqrt{1+m^2}$. Eliminating the root gives $9(2m-4+b)=4(14m-9+b)$, that is, $b=\frac{38}5m$, the center of similarity again; then $\frac{48}5m-4=4\sqrt{1+m^2}$ gives $m=\frac{120}{119}$ (the root $m=0$ is the $x$-axis).`
    },
    "rv-aime96": {
      kind: "review", slug: "1996-aime-13", uses: ["G2.5", "G2.7"],
      answer: "65", prompt: "Enter $m+n$.",
      solution: String.raw`"$AD$ bisects $BC$" puts $D$ on the median from $A$, and a right angle at $D$ makes $D$ the foot of the perpendicular from $B$ to that median. Areas along one line are ratios of lengths.

__The median.__ Let $M$ be the midpoint of $BC$. By the {{go:G2.5:cor-median|median length}}, $AM^2=\frac{2\cdot30+2\cdot6-15}4=\frac{57}4$.

__The foot.__ $AD$ is the projection of $AB$ on line $AM$: by the law of cosines in triangle $ABM$ ({{go:G2.7:cor-angle|reading an angle from the sides}}),
$$\begin{aligned}AD&=AB\cos\angle BAM=\frac{AB^2+AM^2-BM^2}{2\,AM}\\&=\frac{30+\frac{57}4-\frac{15}4}{\sqrt{57}}=\frac{81}{2\sqrt{57}}.\end{aligned}$$
Then $\frac{AD}{AM}=\frac{81}{57}=\frac{27}{19}$, more than $1$: $D$ lies beyond $M$.

__The areas.__ Triangles $ADB$ and $AMB$ have the same height from $B$, so $\frac{[ADB]}{[AMB]}=\frac{27}{19}$, and $[AMB]=\frac12[ABC]$. Hence $\frac{[ADB]}{[ABC]}=\frac{27}{38}$ and $m+n=65$.`
    },
    "rv-cube": {
      kind: "review", uses: ["G2.13", "G2.14"],
      problem: String.raw`Cube $ABCDEFGH$ has edge $6$, with square $ABCD$ as its bottom face and $E$, $F$, $G$, $H$ directly above $A$, $B$, $C$, $D$. Find the distance between the line $AG$ and the line $BD$.`,
      answer: "sqrt(6)", prompt: "Enter the distance.",
      solution: String.raw`The lines $AG$ and $BD$ are skew: $AG$ meets the bottom face only at $A$, which is not on $BD$. The distance between skew lines is measured along their common perpendicular, the direction of the cross product of their directions ({{go:G2.14:thm-cross|cross product}}).

__With the cross product.__ Put $A$ at the origin, $B=(6,0,0)$, $D=(0,6,0)$, $G=(6,6,6)$. The directions are $\mathbf u=(1,1,1)$ for $AG$ and $\mathbf v=(-1,1,0)$ for $BD$, and $\mathbf n=\mathbf u\times\mathbf v=(-1,-1,2)$. The distance is the length of the projection of $\overrightarrow{AB}=(6,0,0)$ on $\mathbf n$ ({{go:G2.13:thm-proj|projection}}):
$$\frac{|\overrightarrow{AB}\cdot\mathbf n|}{|\mathbf n|}=\frac{6}{\sqrt6}=\sqrt6.$$

__Without coordinates.__ $BD$ is perpendicular to the diagonal $AC$ and to the edge $AE$, so it is perpendicular to the plane $ACGE$, which contains $AG$ and meets $BD$ at the center $O$ of the bottom face. So the distance is the distance from $O$ to $AG$ inside the rectangle $ACGE$, which has sides $AC=6\sqrt2$ and $CG=6$. There, $AO=3\sqrt2$ and $\sin\angle GAC=\frac{CG}{AG}=\frac6{6\sqrt3}$, so the distance is $3\sqrt2\cdot\frac1{\sqrt3}=\sqrt6$.`
    },
    "rv-amc12": {
      kind: "review", slug: "2012-amc-12a-16", uses: ["G2.2", "G2.4"],
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`The center $O$ of one circle lies on the other, so the radii $OX$ and $OY$ are equal chords of $C_2$, and equal chords give equal inscribed angles. An angle between a line and a chord that equals the angle the chord subtends elsewhere says the line is a tangent ({{go:G2.4:thm-tc-converse|tangent test}}), and a tangent gives a product.

__Where the points are.__ The arc $XOY$ of $C_2$ lies inside $C_1$, so $Z$, outside $C_1$, is on the other arc: the order on $C_2$ is $X$, $O$, $Y$, $Z$. Let $ZO$ meet the chord $XY$ at $W$, and let $r$ be the radius of $C_1$.

__Equal angles.__ The chords $OX$ and $OY$ of $C_2$ are equal, so $\angle XZO=\angle OZY$. The angle $\angle OXY$ stands on the chord $OY$, as $\angle OZY$ does, so $\angle OXW=\angle OZY=\angle XZW$.

__The radius squared.__ So the line $OX$ makes with the chord $XW$ of the circle through $X$, $W$, $Z$ the angle that chord subtends at $Z$, on the other side of $XW$. By the tangent test, $OX$ is tangent to that circle at $X$, and the {{go:G2.2:thm-tangent|tangent–secant theorem}} from $O$ gives $r^2=OX^2=OW\cdot OZ$.

__The rest of $OZ$.__ Triangles $ZXW$ and $ZOY$ have $\angle XZW=\angle OZY$, and $\angle ZXW=\angle ZXY=\angle ZOY$ (both stand on the chord $ZY$ of $C_2$), so they are similar, and $ZW\cdot ZO=ZX\cdot ZY=91$.

__Adding.__ $W$ lies between $O$ and $Z$, so
$$OZ^2=OZ\,(OW+WZ)=r^2+91,$$
and $r^2=121-91=30$. The radius is $\sqrt{30}$, choice (E).

__With Ptolemy.__ {{go:G2.5:thm-ptolemy|Ptolemy's theorem}} in $XOYZ$ gives $11\,XY=7r+13r$, so $XY=\frac{20r}{11}$, but it needs a second relation. The angles at $Z$ and $O$ are supplementary, and the {{go:G2.7:thm-loc|law of cosines}} in triangles $XZY$ and $XOY$ gives $XY^2=218-182\cos Z=2r^2(1+\cos Z)$. With $XY^2=\frac{400r^2}{121}$ these give $\cos Z=\frac{79}{121}$ and again $r^2=30$. The tangent route needs no angle at all, and it proves more: $OZ^2-ZX\cdot ZY=r^2$ for every point $Z$ on that arc.`
    },
    "rv-pumac12": {
      kind: "review", slug: "2012-pumac-division-a-geometry-7", uses: ["G2.4", "G2.5", "G2.13", "G2.14"],
      answer: "541", prompt: "Enter $a+b$.",
      solution: String.raw`The octahedron is two pyramids on the cyclic quadrilateral, with their apexes on the perpendicular through its circumcenter. So everything comes from the quadrilateral's circumradius and area, and the sides hide a coincidence: $7^2+24^2=625=15^2+20^2$, with $7$ and $24$ opposite, as are $15$ and $20$.

__The diagonals are perpendicular.__ Call the quadrilateral $ABCD$, with $AB=7$, $BC=15$, $CD=24$, $DA=20$. For any four points, expanding each square as a {{go:G2.13:def-dot|dot product}} makes the squares of $A$, $B$, $C$, $D$ cancel, and
$$AB^2+CD^2-BC^2-DA^2=2\,\overrightarrow{CA}\cdot\overrightarrow{BD}.$$
Here the left side is $49+576-225-400=0$, so $AC\perp BD$.

__The circle and the area.__ By the {{go:G2.4:thm-perp|perpendicular-chord theorem}}, $4R^2=AB^2+CD^2=625$, so $R=\frac{25}2$. A quadrilateral with perpendicular diagonals has area $\frac12\,AC\cdot BD$, and {{go:G2.5:thm-ptolemy|Ptolemy's theorem}} gives $AC\cdot BD=7\cdot24+15\cdot20=468$, so the area is $234$.

__The height.__ The plane bisects the third diagonal at the circumcenter $O$, so the solid is two pyramids of the same height $h$ on this base: $2\cdot\frac13\cdot234\cdot h=1040$, and $h=\frac{20}3$.

__The edges.__ Put $O$ at the origin with the quadrilateral in the plane $z=0$. Each of its vertices is at distance $R$ from $O$, and the apexes are $(0,0,\pm h)$, so each of the eight slanted edges has length (Section G2.14.1)
$$\sqrt{R^2+h^2}=\sqrt{\frac{625}4+\frac{400}9}=\sqrt{\frac{7225}{36}}=\frac{85}6.$$
The total is $66+8\cdot\frac{85}6=\frac{538}3$, and $a+b=541$.

__Without the coincidence.__ {{go:G2.5:thm-brahmagupta|Brahmagupta's formula}} gives the area of any cyclic quadrilateral from its sides (here $s=33$ and $\sqrt{26\cdot18\cdot9\cdot13}=234$), but the circumradius would then need the angle between the diagonals or a longer formula. The perpendicular diagonals give both numbers at once.`
    },
    "rv-amc21": {
      kind: "review", slug: "2021-fall-amc-12b-24", uses: ["G2.2", "G2.3", "G2.7"],
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`The point $A$ lies on two secants of the circle $BED$, the lines $ABF$ and $ADE$, so its power gives $AF$ ({{go:G2.2:thm-secants|intersecting secants}}). The bisector meeting the circumcircle again gives a similarity that computes $AD\cdot AE$.

__$AD\cdot AE$.__ Triangles $ABD$ and $AEC$ are similar: $\angle BAD=\angle EAC$ (the bisector), and $\angle ABD=\angle ABC=\angle AEC$ (inscribed angles on arc $AC$). So $\frac{AB}{AE}=\frac{AD}{AC}$, that is, $AD\cdot AE=AB\cdot AC=220$.

__$AF$.__ The power of $A$ with respect to circle $BED$ gives $AB\cdot AF=AD\cdot AE=220$, so $AF=20$. ($F$ is on ray $AB$, beyond $B$.)

__$CF$.__ Now $AF=AC=20$, and the angle at $A$ has $\cos A=\frac{121+400-576}{2\cdot11\cdot20}=-\frac18$. By the {{go:G2.7:thm-loc|law of cosines}},
$$CF^2=400+400-800\left(-\tfrac18\right)=900,$$
so $CF=30$, choice (C).

__Another finish.__ Since $AF=AC$ and $AE$ bisects angle $FAC$, the point $F$ is the reflection of $C$ in line $AE$, so $CF=2\,AC\sin\frac A2$. With $\sin^2\frac A2=\frac{1-\cos A}2=\frac9{16}$, $CF=2\cdot20\cdot\frac34=30$.`
    },
    "rv-ellipse": {
      kind: "review", uses: ["G2.10", "G2.9", "G2.7"],
      problem: String.raw`A point moves along the curve $P(t)=(5\cos t,\,3\sin t)$, and $F_1=(-4,0)$, $F_2=(4,0)$. At a certain moment $PF_1\cdot PF_2=16$. Find the area of triangle $PF_1F_2$ at that moment.`,
      answer: "3sqrt(7)", prompt: "Enter the area.",
      solution: String.raw`The curve is the ellipse $\frac{x^2}{25}+\frac{y^2}9=1$, and $F_1$, $F_2$ are its foci ($c^2=25-9$). Focal distances on an ellipse are linear in $x$: $PF_{1,2}=a\pm ex$ ({{go:G2.9:thm-ellipse|the ellipse}}).

__With the parameter.__ Here $e=\frac45$ and $x=5\cos t$, so $PF_1=5+4\cos t$ and $PF_2=5-4\cos t$. (Directly: $PF_1^2=(5\cos t+4)^2+9\sin^2t=16\cos^2t+40\cos t+25$.) Then $PF_1\cdot PF_2=25-16\cos^2t=16$ gives $\cos^2t=\frac9{16}$ and $|\sin t|=\frac{\sqrt7}4$. The triangle has base $F_1F_2=8$ and height $|y|=3|\sin t|$, so its area is $\frac12\cdot8\cdot\frac{3\sqrt7}4=3\sqrt7$.

__Without the parameter.__ Let $\theta=\angle F_1PF_2$. The sum is $PF_1+PF_2=10$, so by the {{go:G2.7:thm-loc|law of cosines}},
$$\begin{aligned}64&=(PF_1+PF_2)^2-2\,PF_1\cdot PF_2(1+\cos\theta)\\&=100-32(1+\cos\theta),\end{aligned}$$
so $\cos\theta=\frac18$, $\sin\theta=\frac{3\sqrt7}8$, and the area is $\frac12\cdot16\cdot\frac{3\sqrt7}8=3\sqrt7$. In general this route gives $[PF_1F_2]=b^2\tan\frac\theta2$.`
    },
    "rv-hmmt24": {
      kind: "review", slug: "2024-hmmt-february-geometry-5", uses: ["G2.2", "G2.6", "G2.12"],
      answer: "4sqrt(5)-sqrt(7)", prompt: "Enter the length.",
      solution: String.raw`The center of $\omega$ is on line $BC$, so $\omega$ is symmetric in that line: it passes through $A'$, the reflection of $A$ in $BC$. With two known points of $\omega$ on one line, the power of a point on that line gives a tangent length ({{go:G2.2:thm-tangent|tangent–secant}}).

__Coordinates.__ Put $A=(0,0)$, $B=(3,0)$, $D=(0,2)$, $C=(3,8)$. The reflection of $A$ in the line $x=3$ is $A'=(6,0)$, so $\omega$ meets the $x$-axis at $A$ and $A'$.

__The point $X$.__ Line $CD$ is $y=2x+2$, which meets the $x$-axis at $X=(-1,0)$. The tangent from $X$ to $\omega$ along line $CD$ touches at $T$, so $XT^2=XA\cdot XA'=1\cdot7$, and $XT=\sqrt7$.

__$CT$.__ $XC=\sqrt{4^2+8^2}=4\sqrt5$. The point $T$ lies between $X$ and $C$ (it must be on segment $CD$, and $XD=\sqrt5<\sqrt7<4\sqrt5$), so $CT=4\sqrt5-\sqrt7$.

__Finding the circle instead.__ Without the reflection, let the center be $(3,k)$. Tangency to line $2x-y+2=0$ and passing through $A$ give $\frac{|8-k|}{\sqrt5}=\sqrt{9+k^2}$, a quadratic in $k$. It works, but the power of $X$ gets $T$ without finding $\omega$ at all.`
    },
    "rv-aime10": {
      kind: "review", slug: "2010-aime-ii-9", uses: ["G2.1", "G2.6", "G2.7"],
      answer: "11", prompt: "Enter $m+n$.",
      solution: String.raw`The rotation through $60^\circ$ about the center $O$ carries each of the six segments to the next, so the small hexagon is regular with center $O$. Its size is fixed by one number, the distance from $O$ to one of the lines, which is its apothem.

__The distance.__ Take side $2$, $O$ at the origin, $A=(2,0)$, $B=(1,\sqrt3)$, $C=(-1,\sqrt3)$. Then $H$, the midpoint of $BC$, is $(0,\sqrt3)$, and line $AH$ is $\sqrt3x+2y=2\sqrt3$. Its distance from $O$ is $\frac{2\sqrt3}{\sqrt7}$ ({{go:G2.6:thm-point-line|distance from a point to a line}}).

__The ratio.__ The large hexagon's apothem is $\sqrt3$. Areas of regular hexagons are as the squares of their apothems, so the ratio is
$$\left(\frac{2\sqrt3/\sqrt7}{\sqrt3}\right)^2=\frac47,$$
and $m+n=11$.

__Without coordinates.__ In triangle $ABH$, $AB=2$, $BH=1$ and $\angle B=120^\circ$, so $AH=\sqrt{4+1+2}=\sqrt7$ by the {{go:G2.7:thm-loc|law of cosines}}. The side $BC$ is parallel to $OA$ at distance $\sqrt3$, so $[OAH]=\frac12\cdot2\cdot\sqrt3=\sqrt3$, and the distance from $O$ to $AH$ is $\frac{2[OAH]}{AH}=\frac{2\sqrt3}{\sqrt7}$, as before.`
    },
    "rv-bmt25": {
      kind: "review", slug: "2025-bmt-geometry-8", uses: ["G2.2", "G2.3", "G2.4"],
      answer: "8sqrt(13)+2sqrt(73)", prompt: "Enter $AB+AC$.",
      solution: String.raw`"The point of a line from which a segment looks largest" is the point where a circle through the segment's ends touches the line. Tangency then becomes a power: the tangent length from the line's crossing with $AH$.

__Why tangency.__ Let $D$ be the foot of the altitude from $A$, so $A$, $H$, $D$ are collinear and $D$ is on $BC$. Let the circle through $A$ and $H$ touch line $BC$ at $X$ (on the side of $D$ where the maximum lies). Every other point $X'$ of the line, on the same side of $AH$, is outside this circle, and from a point outside a circle a chord is seen at a smaller angle than the inscribed angle on that side (the points that see it at exactly that angle form the arc, {{go:G2.3:thm-equal|equal-angle test}}). So $\angle AX'H<\angle AXH$. By the {{go:G2.4:thm-tangent-test|tangent-length test}}, tangency at $X$ means $DX^2=DH\cdot DA$.

__The altitude.__ Write $DA=a$, $DH=h$, $DX=x$. The right triangles $ADX$ and $HDX$ give $a^2+x^2=400$ and $h^2+x^2=225$, and tangency gives $x^2=ah$. So $a(a+h)=400$ and $h(a+h)=225$; adding, $(a+h)^2=625$, so $a+h=25$, $a=16$, $h=9$ and $x=12$.

__The base.__ The reflection of $H$ in $BC$ lies on the circumcircle ({{go:G2.3:pp-reflect-h|the reflected orthocenter}}), so the power of $D$ with respect to the circumcircle gives $DB\cdot DC=DA\cdot DH=144$ ({{go:G2.2:thm-chords|intersecting chords}}). With $DB+DC=30$, the two pieces are $24$ and $6$, and
$$\begin{aligned}AB+AC&=\sqrt{16^2+24^2}+\sqrt{16^2+6^2}\\&=8\sqrt{13}+2\sqrt{73}.\end{aligned}$$
(Which piece is $DB$ does not matter for the sum.)`
    },
    "rv-aime95d": {
      kind: "review", slug: "1995-aime-12", uses: ["G2.7", "G2.14"],
      answer: "5", prompt: "Enter $m+n$.",
      solution: String.raw`A dihedral angle along an edge is the angle between two perpendiculars to the edge, one in each face, drawn from one point of the edge. Here symmetry supplies that point.

__The perpendiculars.__ Take $OA=OB=OC=1$. Faces $OAB$ and $OCB$ are congruent, so the perpendiculars from $A$ and from $C$ to $OB$ have the same foot $P$, with $AP=CP=\sin45^\circ=\frac{\sqrt2}2$. The dihedral angle is $\theta=\angle APC$.

__The diagonal.__ $AB^2=2-2\cos45^\circ=2-\sqrt2$, and $AC$ is the diagonal of the square base, so $AC^2=2AB^2=4-2\sqrt2$.

__The angle.__ By the {{go:G2.7:thm-loc|law of cosines}} in triangle $APC$,
$$\begin{aligned}\cos\theta&=\frac{\frac12+\frac12-(4-2\sqrt2)}{2\cdot\frac12}\\&=-3+2\sqrt2=-3+\sqrt8,\end{aligned}$$
so $m+n=-3+8=5$. The angle is obtuse, as the faces of a steep pyramid suggest.

__With normal vectors.__ Using {{go:G2.14:def-cross|the cross product}}, put the base in the plane $z=0$ and the apex on the $z$-axis, compute the normals $\overrightarrow{OA}\times\overrightarrow{OB}$ and $\overrightarrow{OB}\times\overrightarrow{OC}$, and take their angle. The arithmetic is longer, and the sign needs care: the normals' angle is $\theta$ or $180^\circ-\theta$ depending on their directions.`
    },
    "rv-bmt24": {
      kind: "review", slug: "2024-bmt-geometry-8", uses: ["G2.2", "G2.14"],
      answer: "81/20", prompt: "Enter the volume.",
      solution: String.raw`Every chord through $P$ is cut by $P$ into pieces with the same product, the power of $P$ ({{go:G2.2:thm-power|power of a point}}; a plane through the chord and the center cuts the sphere in a circle, so the chord theorem applies). Three perpendicular chords make three coordinate axes at $P$.

__Coordinates at $P$.__ Let $k=PA\cdot PD=PB\cdot PE=PC\cdot PF=R^2-OP^2$, and put the chords along the axes with $A$, $B$, $C$ on the positive axes. The center $O$ projects onto each chord at its midpoint, so its coordinates are
$$O=\tfrac12\left(\sqrt6-\tfrac k{\sqrt6},\ \sqrt{10}-\tfrac k{\sqrt{10}},\ \sqrt{15}-\tfrac k{\sqrt{15}}\right).$$

__The power.__ Then $OP^2=\frac14\left[\left(\frac16+\frac1{10}+\frac1{15}\right)k^2-6k+31\right]=\frac14\left[\frac{k^2}3-6k+31\right]$, and $OP^2=10-k$ gives $k^2-6k-27=0$, so $k=9$.

__The volume.__ $PD=\frac9{\sqrt6}$, $PE=\frac9{\sqrt{10}}$, $PF=\frac9{\sqrt{15}}$, and the tetrahedron $DEFP$ has three perpendicular edges at $P$, so its volume is
$$\frac16\cdot\frac{729}{\sqrt{900}}=\frac{729}{180}=\frac{81}{20}.$$`
    },
    "rv-aime95c": {
      kind: "review", slug: "1995-aime-14", uses: ["G2.2", "G2.7"],
      hints: [
        String.raw`The two chords cross. What does the power of the crossing point say about the pieces of each chord?`
      ],
      answer: "378", prompt: "Enter $m+n+d$.",
      solution: String.raw`A point inside a circle at a known distance from the center, on chords of known length: the power of the point ({{go:G2.2:cor-inside|chord products from the center}}) gives the pieces.

__The pieces.__ Let the chords cross at $P$. The pieces of each chord have product $42^2-18^2=1440$ and sum $78$, so they are the roots of $x^2-78x+1440=0$: $48$ and $30$.

__The angle between the chords.__ Each chord is at distance $\sqrt{42^2-39^2}=9\sqrt3$ from the center $O$, so it makes with $OP$ an angle whose sine is $\frac{9\sqrt3}{18}=\frac{\sqrt3}2$: $60^\circ$. The chords are reflections of each other in line $OP$, and the long pieces both point toward the side of $O$, so the angle between a long piece and a short piece is $60^\circ$. These are the two regions with unequal sides.

__The region.__ One of them is triangle $PXY$ with $PX=48$, $PY=30$, $\angle XPY=60^\circ$, plus the circular segment on $XY$. By the {{go:G2.7:thm-loc|law of cosines}}, $XY^2=48^2+30^2-48\cdot30=1764$, so $XY=42$, a chord equal to the radius, with central angle $60^\circ$. The area is
$$\begin{aligned}&\tfrac12\cdot48\cdot30\cdot\tfrac{\sqrt3}2+\left(\tfrac{1764\pi}6-\tfrac{\sqrt3}4\cdot1764\right)\\&\quad=360\sqrt3+294\pi-441\sqrt3\\&\quad=294\pi-81\sqrt3,\end{aligned}$$
and $m+n+d=294+81+3=378$.`
    },
    "rv-aime21": {
      kind: "review", slug: "2021-aime-i-11", uses: ["G2.5", "G2.13"],
      hints: [
        String.raw`Let $P$ be the point where the diagonals cross. How do the lengths $PA_1$ and $PB_1$ compare with $PA$ and $PB$?`,
        String.raw`The answer depends only on the angle between the diagonals. Which facts tie a quadrilateral's four sides to its two diagonals?`
      ],
      answer: "301", prompt: "Enter $m+n$.",
      solution: String.raw`Feet of perpendiculars on the diagonals are projections, and projecting onto a line through the crossing point $P$ multiplies distances from $P$ by the cosine of the angle between the lines. So the small quadrilateral should be the large one shrunk by that cosine, and the work is to find the angle between the diagonals from the sides.

__Each side shrinks by the same factor.__ Let $\varphi=\angle APB$. The right triangles $AA_1P$ and $BB_1P$ give $PA_1=PA\,|\cos\varphi|$ and $PB_1=PB\,|\cos\varphi|$. The angle $A_1PB_1$ equals $\varphi$: if $\varphi<90^\circ$ the feet lie on the rays $PB$ and $PA$, and if $\varphi>90^\circ$ both lie on the opposite rays, which form the vertical angle. So triangles $PA_1B_1$ and $PAB$ are similar, and $A_1B_1=AB\,|\cos\varphi|$. The other three sides work the same way (the angle $BPC$ is $180^\circ-\varphi$, with the same $|\cos|$), so the perimeter is $(4+5+6+7)\,|\cos\varphi|=22\,|\cos\varphi|$.

__The angle from the sides.__ For any four points, expanding each square as a {{go:G2.13:def-dot|dot product}} makes the squares of $A$, $B$, $C$, $D$ cancel, and
$$AB^2+CD^2-BC^2-DA^2=2\,\overrightarrow{CA}\cdot\overrightarrow{BD}.$$
The left side is $16+36-25-49=-22$, so by the {{go:G2.13:thm-dot|angle form of the dot product}}, $AC\cdot BD\,|\cos\varphi|=11$. The quadrilateral is cyclic, so {{go:G2.5:thm-ptolemy|Ptolemy's theorem}} gives $AC\cdot BD=4\cdot6+5\cdot7=59$, and $|\cos\varphi|=\frac{11}{59}$.

So the perimeter is $22\cdot\frac{11}{59}=\frac{242}{59}$, and $m+n=301$.

__Without vectors.__ The law of cosines in the four triangles around $P$, at the angles $\varphi$ and $180^\circ-\varphi$, gives the same identity: the squares $PA^2,\dots,PD^2$ cancel, and the cross terms collect into $-2\cos\varphi\,(PA+PC)(PB+PD)=-2\,AC\cdot BD\cos\varphi$. Either way the cyclic hypothesis is used once, through Ptolemy's theorem, to give the product of the diagonals without finding either diagonal.`
    },
    "rv-amc17": {
      kind: "review", slug: "2017-amc-12a-24", uses: ["G2.2", "G2.3", "G2.7", "G2.12"],
      hints: [
        String.raw`Both parallels give dilations centered at $X$. How do $\frac{XF}{XC}$ and $\frac{XY}{XD}$ compare?`,
        String.raw`How is $XF\cdot XG$ related to a product of chord pieces through $X$?`
      ],
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`The construction is two parallels through points on lines through $X$: each is a dilation centered at $X$ (Section G2.12.1). And $XG$ is a chord piece through $X$, which pairs with $XC$ in the power of $X$.

__The ratios.__ Order the points on $BD$: $BY=\frac{11}{36}BD$ and $BX=\frac34BD=\frac{27}{36}BD$, so $XY=\frac{16}{36}BD=\frac49BD$ and $XD=\frac14BD$. The parallel $YE\parallel DA$ gives $\frac{XE}{XA}=\frac{XY}{XD}=\frac{16}9$, and the parallel $EF\parallel AC$ gives $\frac{XF}{XC}=\frac{XE}{XA}=\frac{16}9$.

__The product.__ By the {{go:G2.2:thm-chords|intersecting chords}} theorem at $X$, $XC\cdot XG=XB\cdot XD$, so
$$\begin{aligned}XF\cdot XG&=\frac{16}9\,XB\cdot XD\\&=\frac{16}9\cdot\frac34\cdot\frac14\,BD^2=\frac{BD^2}3.\end{aligned}$$

__The diagonal.__ $ABCD$ is cyclic, so $\angle C=180^\circ-\angle A$ ({{go:G2.3:thm-opposite|opposite angles}}), and the law of cosines in triangles $ABD$ and $CBD$ gives $BD^2=73-48\cos A=40+24\cos A$. So $\cos A=\frac{11}{24}$ and $BD^2=51$. The answer is $\frac{51}3=17$, choice (A).

__Why the fractions were chosen.__ The data $\frac14$ and $\frac{11}{36}$ look arbitrary, but they only enter through $\frac{XY}{XD}\cdot XB\cdot XD=XY\cdot XB$; the problem is the power of a point in disguise.`
    }
  }
};
