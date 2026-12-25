// Geometry I: the volume review set, "Geometry I Review" (curriculum/packets/G1-review.md).
// Its Review Problems are not a tenth chapter: each needs ideas from at least two chapters ("uses",
// never shown on the page), they come in mixed order, and only the hardest carry a hint. Archive problems
// are ones no chapter places; the others are our own, fresh variants of curriculum/TIER-I-ASSESSMENTS.md.
// tools/curriculum/check-matter.cjs checks the set, and tools/curriculum/verify/g1_review.py every answer.
// Figures: review-figures.js, from tools/curriculum/figures/g1_review.py.
window.MATH_CURRICULUM_REVIEW = window.MATH_CURRICULUM_REVIEW || {};
window.MATH_CURRICULUM_REVIEW["geometry-1"] = {
  title: "Geometry I Review",
  intro: String.raw`These problems review the whole book. Each needs ideas from at least two chapters, and nothing says which: deciding what a problem calls for is part of the work, as in a contest. They come in mixed order, roughly easier first. Every solution says what signaled its method, and many compare a second route. Draw your own figure before you open a solution. Only the hardest problems have a hint.`,
  order: [
    "rv-circ16", "rv-diam", "rv-foot", "rv-strip", "rv-match", "rv-bisector", "rv-equal", "rv-rect",
    "rv-touch", "rv-hexagon", "rv-arch", "rv-altitude", "rv-center", "rv-trisect", "rv-line", "rv-twocircles",
    "rv-triple", "rv-chords", "rv-slice", "rv-stack", "rv-swap", "rv-trapezoid", "rv-corner", "rv-diameter",
    "rv-tangent", "rv-equilateral", "rv-cones", "rv-three", "rv-perp"
  ],
  items: {
    "rv-circ16": {
      kind: "review", slug: "2026-amc-10a-6", uses: ["G1.4", "G1.7"],
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Three given sides are worth a test: is the triangle right? Here $16^2+30^2=256+900=1{,}156=34^2$, so it is, with hypotenuse $34$ (it is $8$-$15$-$17$ doubled).

__The circle.__ The midpoint of the hypotenuse of a right triangle is equally far from all three vertices ({{go:G1.4:cor-hmed|median to the hypotenuse}}), so it is the center of the circle. The hypotenuse is a diameter, and the radius is $17$.

__The regions.__ The diameter leaves a half disk on the side away from the triangle. That is the greatest region, $C$. The other half disk holds the triangle and the regions $A$ and $B$, so
$$A+B=\frac{289\pi}2-\frac{16\cdot30}2=\frac{289\pi}2-240,$$
choice (A).

{{fig:review-circ16}}

Neither $A$ nor $B$ is easy to find alone. The question asks for the sum because the sum is a half disk minus a triangle.`
    },
    "rv-diam": {
      kind: "review", slug: "2017-amc-12b-6", uses: ["G1.7", "G1.8"],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`The endpoints of a diameter are given, and a third point of the circle is wanted. A diameter seen from a point of the circle makes a right angle.

__The right angle.__ Let $O=(0,0)$, $A=(8,6)$, and let $X$ be the second point on the $x$-axis. By the {{go:G1.7:thm-ins|inscribed angle theorem}}, $\angle OXA=90^\circ$. Line $OX$ is the $x$-axis, so $XA$ is vertical. Then $X$ is directly below $A$, at $(8,0)$, choice (D).

{{fig:review-diam}}

__By distances.__ The center is the midpoint $(4,3)$ and the radius is $5$. A point $(x,0)$ of the circle has $(x-4)^2+9=25$, so $x-4=\pm4$, and $x=0$ or $x=8$. The right angle gives the point without any equation.`
    },
    "rv-foot": {
      kind: "review", slug: "1989-ahsme-7", uses: ["G1.2", "G1.4"],
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`An altitude makes right triangles, and $M$ is the midpoint of the hypotenuse of one of them.

Triangle $AHC$ has its right angle at $H$ and hypotenuse $AC$. So $MH=MC$ ({{go:G1.4:cor-hmed|median to the hypotenuse}}). Triangle $MHC$ is isosceles, and
$$\angle MHC=\angle MCH=30^\circ,$$
choice (C).

{{fig:review-foot}}

The angles at $A$ and $B$ were never used, and neither was the median as a line: only its foot $M$ matters. A contest figure often shows more than its question needs.`
    },
    "rv-strip": {
      kind: "review", uses: ["G1.3", "G1.5"],
      problem: String.raw`In triangle $ABC$, $BC=24$. Point $D$ is on $AB$ with $AD:DB=3:1$, and point $E$ is on $AC$ with $AE:EC=3:1$. Quadrilateral $DBCE$ has area $105$. Find the distance between lines $DE$ and $BC$.`,
      answer: "5", prompt: "Enter the distance.",
      solution: String.raw`Two sides cut in the same ratio give a parallel, and then lengths and areas follow from one scale factor.

__The scale.__ $\frac{AD}{AB}=\frac{AE}{AC}=\frac34$ with a shared angle at $A$, so triangle $ADE$ is similar to triangle $ABC$ (SAS), and $DE\parallel BC$. Its area is $\frac9{16}[ABC]$, so the quadrilateral has the other $\frac7{16}$.

__The height.__ $[ABC]=\frac{16}7\cdot105=240$, so the height from $A$ is $\frac{2\cdot240}{24}=20$. Line $DE$ is $\frac34$ of the way from $A$ to $BC$, which leaves $\frac14\cdot20=5$.

{{fig:review-strip}}

__As a trapezoid.__ $DE=\frac34\cdot24=18$, and $\frac{18+24}2\cdot h=105$ gives $h=5$ at once. Both routes begin by proving that $DE\parallel BC$. Without that, "the distance between the lines" would mean nothing.`
    },
    "rv-match": {
      kind: "review", slug: "2026-amc-10a-9", uses: ["G1.2", "G1.3"],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Similar triangles are given, but not which sides correspond. Settle that before writing a proportion.

__The correspondence.__ Let the larger triangle be the smaller one enlarged by $k>1$. Its sides $9$ and $12$ come from sides $\frac9k$ and $\frac{12}k$ of the smaller triangle. Now $\frac9k<9$, so it is neither of the smaller triangle's sides $9$ and $12$: it is the third side. The triangle is scalene, so $\frac{12}k$ is a different side, and it is less than $12$. It must be $9$.

__The lengths.__ $\frac{12}k=9$ gives $k=\frac43$. The smaller triangle has sides $\frac{27}4,9,12$ and the larger $9,12,16$. The longest side is $16$, choice (D).

{{fig:review-match}}

__The check.__ $\frac{27}4+9>12$, so the triangles exist ({{go:G1.2:thm-ineq|triangle inequality}}). A pair such as $9,12$ and $12,16$ with too short a third side would have failed here.`
    },
    "rv-bisector": {
      kind: "review", slug: "2018-hmmt-february-geometry-1", uses: ["G1.2", "G1.4"],
      answer: "169/10", prompt: "Enter the length.",
      solution: String.raw`"Perpendicular bisector" means equal distances, and $5,12,13$ is a right triangle.

__The equal distances.__ $O$ is on the perpendicular bisector of $GT$, so $OG=OT$ ({{go:G1.2:thm-pbis|perpendicular bisector theorem}}). Call this length $x$.

__The right angle.__ $5^2+12^2=13^2$, so $\angle GRT=90^\circ$. The point $O$ is on the extension of $GR$ beyond $R$, so $OR=x-5$, and triangle $ORT$ has a right angle at $R$. Then
$$\begin{aligned}x^2&=(x-5)^2+12^2\\0&=-10x+25+144,\end{aligned}$$
and $x=\frac{169}{10}$.

{{fig:review-bisector}}

__By similarity.__ Let $M$ be the midpoint of $GT$. Triangles $GMO$ and $GRT$ are right and share the angle at $G$, so $\frac{GO}{GT}=\frac{GM}{GR}=\frac{13/2}5$, and $GO=\frac{169}{10}$.`
    },
    "rv-equal": {
      kind: "review", slug: "2011-amc-10b-18", uses: ["G1.1", "G1.2", "G1.4"],
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Equal angles in a figure with parallel sides: carry one of them across the parallels and look for an isosceles triangle.

__The isosceles triangle.__ $AB\parallel DC$, so $\angle AMD=\angle CDM$. With $\angle AMD=\angle CMD$, triangle $CDM$ has two equal angles, at $M$ and $D$. So $CM=CD=6$.

__The right triangle.__ Triangle $MBC$ has a right angle at $B$, with $BC=3$ and hypotenuse $CM=6$. The leg is half the hypotenuse, so $\angle CMB=30^\circ$ ({{go:G1.4:thm-special|special right triangles}}).

__The line $AB$.__ The three angles at $M$ make a straight angle: $2\angle AMD+30^\circ=180^\circ$. So $\angle AMD=75^\circ$, choice (E).

{{fig:review-equal}}`
    },
    "rv-rect": {
      kind: "review", slug: "2017-amc-10b-15", uses: ["G1.4", "G1.5"],
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`$E$ is the foot of an altitude to a hypotenuse, and $E$ is on the side $AC$ of triangle $ADC$. The first fact places $E$, and the second turns a length ratio into an area ratio.

__Where $E$ is.__ In right triangle $ABC$, $AC=5$ and $AB^2=AE\cdot AC$ ({{go:G1.4:thm-alt|altitude theorem}}), so $AE=\frac95$.

__The area.__ Triangles $ADE$ and $ADC$ have the same height from $D$, so their areas are in the ratio $AE:AC$, which is $\frac95:5=\frac9{25}$. Since $[ADC]=\frac{3\cdot4}2=6$,
$$[ADE]=\frac9{25}\cdot6=\frac{54}{25},$$
choice (E).

{{fig:review-rect}}

The fraction $\frac9{25}$ is also $\left(\frac35\right)^2$, the ratio of the similar triangles $AEB$ and $ABC$. That is no accident: $[AEB]$ is $\frac9{25}$ of $[ABC]=6$ too, so $E$ makes equal areas with $B$ and with $D$.`
    },
    "rv-touch": {
      kind: "review", uses: ["G1.4", "G1.6"],
      problem: String.raw`The incircle of a right triangle touches the hypotenuse at a point that divides it into pieces of lengths $4$ and $21$. Find the area of the triangle.`,
      answer: "84", prompt: "Enter the area.",
      solution: String.raw`Where the incircle touches the sides, equal tangent lengths split all three sides, and the right angle adds the Pythagorean equation.

__The sides.__ Let the inradius be $r$. At the right angle, the two radii and the two tangents make a square, so both tangent lengths there are $r$. By {{go:G1.6:thm-tan|equal tangent lengths}}, the legs are $r+4$ and $r+21$, and the hypotenuse is $25$.

__The equation.__
$$\begin{aligned}(r+4)^2+(r+21)^2&=625\\2r^2+50r+457&=625\\r^2+25r-84&=0\end{aligned}$$
This is $(r-3)(r+28)=0$, so $r=3$. The legs are $7$ and $24$, and the area is $84$.

{{fig:review-touch}}

__A shortcut.__ The area is $\frac12(r+4)(r+21)=\frac12(r^2+25r+84)$, and the last equation says $r^2+25r=84$. So the area is $\frac12(84+84)=84$, the product $4\cdot21$ of the two pieces. The same steps with pieces $m$ and $n$ give the area $mn$ for every right triangle.`
    },
    "rv-hexagon": {
      kind: "review", slug: "2020-amc-10b-14", uses: ["G1.4", "G1.7"],
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Neighboring semicircles overlap, so subtracting six half disks removes some area twice. The hexagon's symmetry offers a better cut: into six equilateral triangles.

__One triangle.__ Let $O$ be the center, $AB$ a side and $M$ its midpoint. Triangle $OAB$ is equilateral with side $2$ ({{go:G1.7:thm-hexa|regular hexagon facts}}). Let $P$ and $Q$ be the midpoints of $OA$ and $OB$. Then $MA=MB=MP=MQ=1$, so the semicircle on $AB$ passes through $P$ and $Q$. Inside the triangle it covers the two equilateral triangles $AMP$ and $BMQ$ and the $60^\circ$ sector $PMQ$:
$$2\cdot\frac{\sqrt3}4+\frac\pi6.$$

__The neighbors.__ The next semicircle reaches into triangle $OAB$ across $OB$. By symmetry in line $OB$, the part it covers there is the mirror image of the thin slice of our own half disk that lies beyond chord $BQ$. That image is inside triangle $BMQ$, which is already covered. So the neighbors change nothing.

__The total.__ The triangle has area $\sqrt3$, so $\frac{\sqrt3}2-\frac\pi6$ of it is shaded. Six of these make $3\sqrt3-\pi$, choice (D).

{{fig:review-hexagon}}`
    },
    "rv-arch": {
      kind: "review", slug: "2009-amc-10b-24", uses: ["G1.1", "G1.2", "G1.7"],
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Congruent isosceles trapezoids set leg to leg turn by the same angle each time, so extend the legs and look for a common point.

__The center.__ Extending the two legs of an isosceles trapezoid gives an isosceles triangle. Neighbors share a leg, and the trapezoids are congruent, so all nine triangles have the same apex. The two outer legs lie on the ground line, so the nine apex angles fill a straight angle, and each is $\frac{180^\circ}9=20^\circ$.

__The angles.__ Each triangle has base angles $\frac{180^\circ-20^\circ}2=80^\circ$. These are the trapezoid's smaller angles. The larger ones are supplementary to them, since the bases are parallel: $x=100$, choice (A).

{{fig:review-arch}}

__By the opening.__ The nine inner sides and the ground line bound a decagon, with angle sum $8\cdot180^\circ=1440^\circ$. At each of the eight upper corners two trapezoids meet, so the opening's angle is $360^\circ-2x$, and at the two lower corners it is $180^\circ-x$. Then $8(360-2x)+2(180-x)=1440$ gives $18x=1800$.`
    },
    "rv-altitude": {
      kind: "review", slug: "2025-amc-10b-13", uses: ["G1.3", "G1.4"],
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`A ratio is asked and no length is given, so choose lengths. The altitude and the median cross, and a parallel through the altitude's foot turns the crossing into similar triangles.

__The lengths.__ Let the right angle be at $C$, with $BC=2$, $AB=4$ and $AC=2\sqrt3$. The altitude $CH$ meets $AB$ at $H$ with $BC^2=BH\cdot BA$, so $BH=1$ and $AH=3$. The shortest side is $BC$. Let $M$ be its midpoint, and let $AM$ meet $CH$ at $P$.

__The parallel.__ Draw $HK\parallel BC$ with $K$ on $AM$. In triangle $ABM$, $\frac{HK}{BM}=\frac{AH}{AB}=\frac34$. And $BM=MC$, so $HK=\frac34MC$. Triangles $PHK$ and $PCM$ are similar, since $HK\parallel CM$, so
$$\frac{PH}{PC}=\frac{HK}{CM}=\frac34.$$
Then $x:y=3:4$, and $\frac x{x+y}=\frac37$, choice (A).

{{fig:review-altitude}}

__In coordinates.__ Put $C=(0,0)$, $B=(2,0)$, $A=(0,2\sqrt3)$. Then $H=\left(\frac32,\frac{\sqrt3}2\right)$, a point of $CH$ is $\left(\frac{3t}2,\frac{\sqrt3t}2\right)$, and line $AM$ is $y=2\sqrt3-2\sqrt3x$. Substituting gives $\frac t2=2-3t$, so $t=\frac47$: $P$ is $\frac47$ of the way from $C$ to $H$.`
    },
    "rv-center": {
      kind: "review", proof: true, uses: ["G1.2", "G1.3", "G1.6"],
      problem: String.raw`In triangle $ABC$ the centroid and the incenter are the same point. Prove that the triangle is equilateral.`,
      solution: String.raw`Each center is defined by three lines through the vertices, so one shared point makes those lines coincide.

Let $P$ be the common point, and let line $AP$ meet $BC$ at $D$. $P$ is the centroid, so $AD$ is a median and $BD=DC$. $P$ is the incenter, so $AD$ bisects $\angle A$, and by the {{go:G1.3:thm-bis|angle bisector theorem}}
$$\frac{AB}{AC}=\frac{BD}{DC}=1.$$
So $AB=AC$. The same argument from vertex $B$ gives $BA=BC$. All three sides are equal.

{{fig:review-center}}

__Without the theorem.__ Extend $AD$ beyond $D$ to $A'$ with $DA'=AD$. Triangles $ADB$ and $A'DC$ are congruent by SAS, so $CA'=AB$ and $\angle CA'D=\angle BAD=\angle CAD$. Triangle $CAA'$ is then isosceles, and $AC=CA'=AB$.

"The median and the bisector from $A$ look the same" is what the proof has to use, not what it proves. The fact that does the work is that one line has both properties.`
    },
    "rv-trisect": {
      kind: "review", slug: "2014-amc-10b-15", uses: ["G1.4", "G1.5"],
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`A trisected right angle makes $30^\circ$ and $60^\circ$, so two special right triangles share the side $AD$.

Let $AD=CB=1$ and $DC=2$. In right triangle $ADE$, $\angle ADE=30^\circ$, so $AE=\frac1{\sqrt3}$. In right triangle $ADF$, $\angle ADF=60^\circ$, so $AF=\sqrt3$, which is less than $AB=2$ as the figure requires. Then
$$EF=\sqrt3-\frac1{\sqrt3}=\frac2{\sqrt3}.$$

Triangle $DEF$ has base $EF$ on $AB$ and height $AD=1$, so its area is $\frac1{\sqrt3}=\frac{\sqrt3}3$. The rectangle has area $2$, and the ratio is $\frac{\sqrt3}6$, choice (A).

{{fig:review-trisect}}

Equal angles at $D$ do not cut equal pieces on $AB$: $AE$ is only half of $EF$. In fact $ED=EF$, because triangle $DEF$ has two $30^\circ$ angles.`
    },
    "rv-line": {
      kind: "review", uses: ["G1.3", "G1.5"],
      problem: String.raw`Triangle $ABC$ has area $30$. Point $E$ is the midpoint of $AC$, and $D$ is the point of $AB$ with $AD:DB=2:1$. Line $ED$ meets line $BC$ at $X$. Find the area of triangle $XBD$.`,
      answer: "10", prompt: "Enter the area.",
      solution: String.raw`A line crosses the sides of a triangle and one side extended. A parallel through $B$ links the two known ratios.

__Where $X$ is.__ $D$ is nearer to $B$ than to $A$, so line $ED$ leaves the triangle through $D$ and meets the extension of $CB$ beyond $B$. Draw $BF\parallel AC$ with $F$ on line $ED$. Triangles $DBF$ and $DAE$ are similar, so $\frac{BF}{AE}=\frac{DB}{DA}=\frac12$. And $AE=EC$, so $BF=\frac12EC$. Triangles $XBF$ and $XCE$ are similar as well, so
$$\frac{XB}{XC}=\frac{BF}{CE}=\frac12.$$
So $B$ is the midpoint of $XC$.

__The area.__ $XB=BC$, so triangles $ABX$ and $ABC$ have equal bases and the same height, and $[ABX]=30$. In triangle $ABX$, $DB=\frac13AB$, so $[XBD]=\frac13\cdot30=10$ ({{go:G1.5:thm-share|shared heights}}).

{{fig:review-line}}

__By medians.__ $AB$ and $XE$ are both medians of triangle $AXC$, and they meet at $D$. So $D$ is the centroid, which explains the given ratio $2:1$. The six small triangles of a centroid have equal areas, and $[AXC]=60$, so $[XBD]=10$.`
    },
    "rv-twocircles": {
      kind: "review", slug: "2016-hmmt-november-general-7", uses: ["G1.4", "G1.6", "G1.7"],
      answer: "7", prompt: "Enter the length.",
      hints: [String.raw`$E$ is on two tangents of each circle. Which lengths from $E$ are equal?`],
      solution: String.raw`The altitude of a $13$-$14$-$15$ triangle splits it into a $5$-$12$-$13$ and a $9$-$12$-$15$ triangle, and circles touching several lines ask for equal tangent lengths.

__The two circles.__ $AD=12$, $BD=5$, $DC=9$. In a right triangle the inradius is half of the legs' sum minus the hypotenuse, so the radii are $\frac{5+12-13}2=2$ and $\frac{9+12-15}2=3$. The circles touch $AD$ at distances $2$ and $3$ from $D$, and they touch $BC$ at points $2$ to the left of $D$ and $3$ to its right.

__The other tangent.__ Let it touch the circles at $P$ and $Q$. The two external tangents are mirror images in the line of centers, so $PQ$ has the same length as the tangent segment on $BC$, which is $2+3=5$. From $E$, on $AD$, the {{go:G1.7:thm-from|tangents from a point}} to each circle are equal:
$$EP=ED-2,\qquad EQ=ED-3.$$
So $PQ=2ED-5=5$, which gives $ED=5$ and $AE=12-5=7$.

{{fig:review-twocircles}}

$ED$ and $PQ$ came out equal. That happens for any two circles that share the tangent $AD$ in this way, since both numbers equal the sum of the two radii.`
    },
    "rv-triple": {
      kind: "review", slug: "2017-amc-10b-19", uses: ["G1.4", "G1.5"],
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Sides are extended by known multiples, so compare areas through shared heights, with $[ABC]=1$.

__One corner.__ Join $B'$ and $C$. Triangles $AB'C$ and $ABC$ have the same height from $C$, and $AB'=4AB$, so $[AB'C]=4$. Triangles $AA'B'$ and $AB'C$ have the same height from $B'$, and $AA'=3CA$, so $[AA'B']=12$.

__The whole.__ By symmetry the other two corner triangles, $BB'C'$ and $CC'A'$, also have area $12$. So
$$[A'B'C']=1+3\cdot12=37,$$
choice (E).

{{fig:review-triple}}

__By lengths.__ Triangle $A'B'C'$ is equilateral, by the same symmetry, so the ratio is the square of its side when $AB=1$. In triangle $AA'B'$, $AA'=3$, $AB'=4$ and $\angle A=120^\circ$. Drop the perpendicular from $B'$ to line $A'A$: the piece beyond $A$ is $2$ and the height is $2\sqrt3$. So $A'B'^2=5^2+12=37$. The area route never used the equal sides, and it gives $37$ for a triangle of any shape.`
    },
    "rv-chords": {
      kind: "review", uses: ["G1.4", "G1.5", "G1.7"],
      problem: String.raw`A trapezoid has parallel sides of lengths $30$ and $16$, and all four of its vertices are on a circle of radius $17$. Find all possible areas of the trapezoid.`,
      answer: "161, 529", prompt: "Enter every possible area, separated by commas.",
      solution: String.raw`The parallel sides are parallel chords, and "all possible" suggests that the figure can be drawn in more than one way.

__The distances.__ The perpendicular from the center to a chord bisects it ({{go:G1.7:thm-chord|chord theorem}}). The chords are at distances
$$\begin{aligned}\sqrt{17^2-15^2}&=8,\\\sqrt{17^2-8^2}&=15\end{aligned}$$
from the center. Being parallel, they have a common perpendicular through the center.

__Two figures.__ If the chords are on the same side of the center, the height is $15-8=7$. If the center is between them, it is $15+8=23$. The average of the parallel sides is $23$, so the areas are $23\cdot7=161$ and $23\cdot23=529$.

{{fig:review-chords}}

A sketch usually shows only one of the two positions. The distances say where the chords can be; the picture does not.`
    },
    "rv-slice": {
      kind: "review", slug: "2008-amc-10a-21", uses: ["G1.4", "G1.5", "G1.9"],
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`The section has four vertices with known places on the cube, so find its sides first and let them say what kind of quadrilateral it is.

__The shape.__ Each side of $ABCD$ joins a vertex of the cube to the midpoint of an edge across one face, so it is the hypotenuse of a right triangle with legs $1$ and $\frac12$. All four sides are equal, and $ABCD$ is a rhombus.

__The diagonals.__ $AC$ is a diagonal of the cube, of length $\sqrt3$ ({{go:G1.9:thm-box|box diagonal formula}}). $B$ and $D$ are the midpoints of opposite edges, so $BD$ equals a face diagonal, $\sqrt2$.

__The area.__ The diagonals of a rhombus are perpendicular, so the area is $\frac12\sqrt3\cdot\sqrt2=\frac{\sqrt6}2$, choice (A).

{{fig:review-slice}}

The rhombus is not a square: its diagonals differ. Taking it for a square of side $\frac{\sqrt5}2$ would give $\frac54$, which is choice (B).`
    },
    "rv-stack": {
      kind: "review", slug: "2014-amc-10a-19", uses: ["G1.3", "G1.9"],
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`$XY$ crosses horizontal planes, the tops and bottoms of the cubes. Parallel planes cut a segment in the same ratio as they cut a vertical line.

__The whole segment.__ $X$ is a top vertex of the smallest cube and $Y$ is at the bottom of the largest, at the opposite corner. The heights add to $1+2+3+4=10$. The four cubes share the vertical edge line under $X$, so across the floor $Y$ is $4$ to the right and $4$ back. By the {{go:G1.9:thm-box|box diagonal formula}},
$$XY=\sqrt{10^2+4^2+4^2}=\sqrt{132}=2\sqrt{33}.$$

__The part in the third cube.__ That cube takes up $3$ of the $10$ units of height, so the part of $XY$ between its top and bottom planes is $\frac3{10}\cdot2\sqrt{33}=\frac{3\sqrt{33}}5$, choice (A).

{{fig:review-stack}}

__Is that part inside the cube?__ At depth $d$ below $X$ the segment is $\frac4{10}d$ to the right and the same distance back. Between depths $3$ and $6$ this runs from $1.2$ to $2.4$, always less than $3$. So yes: the segment enters through the top face and leaves through the bottom face.`
    },
    "rv-swap": {
      kind: "review", uses: ["G1.2", "G1.8"],
      problem: String.raw`In triangle $ABC$, $AB=AC$. Point $D$ is on side $AB$, between $A$ and $B$, and $E$ is on the extension of $CA$ beyond $A$, with $AE=AD$. If $BE=CD$, find $\angle BAC$ in degrees.`,
      answer: "90", prompt: "Enter the angle in degrees.",
      solution: String.raw`If $E$ were on side $AC$, SAS would give $BE=CD$ in every isosceles triangle. Here the two included angles are $\angle BAE$ and $\angle CAD$, and they are supplementary, not equal.

__One direction.__ If $\angle BAC=90^\circ$, both angles are right, and triangles $BAE$ and $CAD$ are congruent by SAS. So $90^\circ$ works. Is it the only angle?

__The other direction.__ In triangles $BAE$ and $CAD$, $AB=AC$, $AE=AD$, and now $BE=CD$. They are congruent by SSS, so $\angle BAE=\angle CAD=\angle BAC$. The two angles also add to $180^\circ$, because $E$, $A$, $C$ are on a line. So $\angle BAC=90^\circ$.

{{fig:review-swap}}

__In coordinates.__ Put $A$ at the origin, $C=(b,0)$, $B=(p,q)$ with $p^2+q^2=b^2$, $AD=AE=d$. Then $E=(-d,0)$ and $D=\left(\frac{dp}b,\frac{dq}b\right)$, and
$$\begin{aligned}BE^2&=b^2+d^2+2pd,\\CD^2&=b^2+d^2-2pd.\end{aligned}$$
They are equal only when $p=0$, that is, when $B$ is directly above $A$. The formulas also show which is longer in the other cases: $BE$ when the angle at $A$ is acute, $CD$ when it is obtuse.`
    },
    "rv-trapezoid": {
      kind: "review", slug: "2014-amc-10b-21", uses: ["G1.4", "G1.5"],
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Four sides of a trapezoid are given and a diagonal is wanted. Heights from both ends of the short base leave a rectangle and two right triangles.

__The feet.__ Let $AD=10$ and $BC=14$, and drop heights $h$ from $D$ and $C$ to $AB$. The feet cut off $x$ next to $A$ and $33-21-x=12-x$ next to $B$. So
$$\begin{aligned}h^2+x^2&=100,\\h^2+(12-x)^2&=196.\end{aligned}$$
Subtracting gives $144-24x=96$, so $x=2$ and $h^2=96$.

__The diagonals.__ The foot under $C$ is $2+21=23$ from $A$, so $AC^2=23^2+96=625$ and $AC=25$. The foot under $D$ is $31$ from $B$, so $BD^2=31^2+96=1057$, which is more. The shorter diagonal is $25$, choice (B).

{{fig:review-trapezoid}}

The shorter diagonal starts where the shorter leg meets the long base. If the leg lengths were swapped, the two diagonals would only trade names, so the answer does not depend on which leg is $10$.`
    },
    "rv-corner": {
      kind: "review", uses: ["G1.4", "G1.5", "G1.9"],
      problem: String.raw`A cube has edge $12$, and $V$ is one of its vertices. A plane passes through the midpoints of the three edges that meet at $V$. Find the distance from $V$ to the plane.`,
      answer: "2sqrt(3)", prompt: "Enter the distance.",
      hints: [String.raw`The plane cuts off a small pyramid. In how many ways can you compute its volume?`],
      solution: String.raw`The distance is a height, and a height can be read from a volume that is known in another way.

__One volume.__ The plane cuts off a pyramid with vertex $V$. Three of its edges have length $6$ and are perpendicular to each other. Taking one of the right triangles as the base, its volume is $\frac13\cdot\frac{6\cdot6}2\cdot6=36$ ({{go:G1.9:thm-pyr|one-third rule}}).

__The section.__ The three midpoints are $6\sqrt2$ apart, so the section is an equilateral triangle, with area $\frac{\sqrt3}4\cdot72=18\sqrt3$.

__The height.__ With the section as the base, the same volume is $\frac13\cdot18\sqrt3\cdot h=36$, so
$$h=\frac6{\sqrt3}=2\sqrt3.$$

{{fig:review-corner}}

__By a right triangle.__ $V$ is $6$ from each corner of the section, so the foot of its perpendicular is equally far from all three corners: it is the center of the equilateral triangle. The center of an equilateral triangle of side $6\sqrt2$ is $\frac{6\sqrt2}{\sqrt3}=2\sqrt6$ from each corner, and $h=\sqrt{36-24}=2\sqrt3$. The full diagonal of the cube from $V$ is $12\sqrt3$, so the plane cuts it one sixth of the way along.`
    },
    "rv-diameter": {
      kind: "review", slug: "2026-amc-12b-10", uses: ["G1.7", "G1.8"],
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`The base $AB=38$ is known, so only the height of $C$ above it is missing. $C$ has two known distances, from the center of the circle and from $D$, and both points are on line $AB$.

__Coordinates.__ Put the center at the origin and $A=(-19,0)$, $B=(19,0)$. Then $D=(-5,0)$. For $C=(x,y)$,
$$\begin{aligned}x^2+y^2&=361,\\(x+5)^2+y^2&=256.\end{aligned}$$
Subtracting the first from the second gives $10x+25=-105$, so $x=-13$ and $y^2=361-169=192$.

__The area.__ $|y|=8\sqrt3$, and $[ABC]=\frac12\cdot38\cdot8\sqrt3=152\sqrt3$, choice (B).

{{fig:review-diameter}}

__Without coordinates.__ Let $H$ be the foot of the height from $C$. $\angle ACB=90^\circ$, so $CH^2=AH\cdot HB$. With $AH=t$, this is $t(38-t)$. In right triangle $CHD$ it is also $256-(14-t)^2$. Setting these equal gives $38t=60+28t$, so $t=6$ and $CH^2=6\cdot32=192$.`
    },
    "rv-tangent": {
      kind: "review", slug: "2021-fall-amc-10a-15", uses: ["G1.4", "G1.6", "G1.7"],
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Tangents bring right angles at the points of contact, and right angles over one segment put points on one circle.

__The right angles.__ Let $O$ be the center of the given circle. Then $OB\perp AB$ and $OC\perp AC$ ({{go:G1.6:thm-touch|radius and tangent}}). So $OA$ is the hypotenuse of both right triangles $ABO$ and $ACO$.

__The circle.__ The midpoint of a hypotenuse is equally far from all three vertices ({{go:G1.4:cor-hmed|median to the hypotenuse}}). So the midpoint of $OA$ is equally far from $A$, $B$, $C$ and $O$. The circle through $A$, $B$, $C$ has diameter $OA$, and
$$OA^2=AB^2+OB^2=54+50=104.$$
Its area is $\pi\cdot\frac{104}4=26\pi$, choice (C).

{{fig:review-tangent}}

$BC$ was never needed. A longer route finds $BC$ and the height of triangle $ABC$ and then the circumradius. The two right angles do all of that at once.`
    },
    "rv-equilateral": {
      kind: "review", slug: "2010-amc-10b-19", uses: ["G1.2", "G1.4", "G1.7"],
      answer: "B", prompt: "Enter the letter of your choice.",
      hints: [String.raw`The points $A$ and $O$ have something in common, seen from the ends of the chord. On which line must both of them be?`],
      solution: String.raw`Two points, $A$ and $O$, are each equally far from $B$ and $C$, so both are on one line, and right triangles stand on it.

__The line.__ $AB=AC$ and $OB=OC$, so $A$ and $O$ are on the perpendicular bisector of $BC$. Let $M$ be the midpoint of $BC$ and let $BC=s$. Then $AM=\frac{s\sqrt3}2$ and $BM=\frac s2$, and $OM^2+BM^2=OB^2=156$.

__Where $O$ is.__ $O$ is outside the triangle, so on this line it is either beyond $A$ or beyond $M$.

- Beyond $A$: $OM=4\sqrt3+\frac{s\sqrt3}2$.
- Beyond $M$: $OM=4\sqrt3-\frac{s\sqrt3}2$.

In the first case
$$\begin{aligned}\left(4\sqrt3+\tfrac{s\sqrt3}2\right)^2+\tfrac{s^2}4&=156\\s^2+12s+48&=156\\(s-6)(s+18)&=0,\end{aligned}$$
so $s=6$. In the second the middle sign changes, giving $(s+6)(s-18)=0$ and $s=18$. But then $AM=9\sqrt3$ is more than $AO=4\sqrt3$, so $O$ is not beyond $M$ but inside the triangle, against the condition. The side is $6$, choice (B).

{{fig:review-equilateral}}

Choice (E) is $18$: it waits for a solver who does not check where $O$ lies.`
    },
    "rv-cones": {
      kind: "review", slug: "2012-amc-10b-17", uses: ["G1.4", "G1.7", "G1.9"],
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Rolling up a sector keeps two lengths: the radius becomes the slant height, and the arc becomes the circumference of the base ({{go:G1.9:thm-cone|unrolling rule for cones}}).

__The bases.__ Both slant heights are $12$. A sector of $120^\circ$ has an arc of $\frac13\cdot24\pi=8\pi$, so its cone has radius $4$. The other sector has the remaining arc $16\pi$, so its cone has radius $8$.

__The heights.__ By the Pythagorean theorem the heights are
$$\begin{aligned}\sqrt{144-16}&=8\sqrt2,\\\sqrt{144-64}&=4\sqrt5.\end{aligned}$$

__The ratio.__ The factor $\frac\pi3$ cancels:
$$\frac{4^2\cdot8\sqrt2}{8^2\cdot4\sqrt5}=\frac{\sqrt2}{2\sqrt5}=\frac{\sqrt{10}}{10},$$
choice (C).

{{fig:review-cones}}

The cones are not similar: their slant heights are equal and their radii are not. So cubing the ratio $\frac12$ of the radii, which gives choice (A), is wrong.`
    },
    "rv-three": {
      kind: "review", slug: "2016-amc-10a-21", uses: ["G1.5", "G1.7", "G1.8"],
      answer: "D", prompt: "Enter the letter of your choice.",
      hints: [String.raw`How far apart are the points where two touching circles meet the line?`],
      solution: String.raw`The centers are at heights $1,2,3$ above the line, so only their horizontal distances are missing, and tangent circles give those.

__Along the line.__ The centers $P$ and $Q$ are $1+2=3$ apart and their heights differ by $1$, so $P'Q'=\sqrt{9-1}=2\sqrt2$. In the same way $QR=5$ and $Q'R'=\sqrt{25-1}=2\sqrt6$. Both circles touch $l$ from the same side, and $Q'$ is between $P'$ and $R'$.

__The area.__ Take the trapezoids under the segments. $PP'R'R$ has parallel sides $1$ and $3$, average $2$, so its area is $2(2\sqrt2+2\sqrt6)$. The trapezoids $PP'Q'Q$ and $QQ'R'R$ have areas $\frac32\cdot2\sqrt2=3\sqrt2$ and $\frac52\cdot2\sqrt6=5\sqrt6$. The triangle is the difference:
$$\begin{aligned}[PQR]&=3\sqrt2+5\sqrt6-4\sqrt2-4\sqrt6\\&=\sqrt6-\sqrt2,\end{aligned}$$
choice (D).

{{fig:review-three}}

__In coordinates.__ With $P=(0,1)$, $Q=(2\sqrt2,2)$ and $R=(2\sqrt2+2\sqrt6,3)$, the {{go:G1.8:thm-det|determinant formula}} from $P$ gives $\frac12\left|2\sqrt2\cdot2-1\cdot(2\sqrt2+2\sqrt6)\right|$, the same value. The positive result says that $Q$ is slightly above segment $PR$.`
    },
    "rv-perp": {
      kind: "review", slug: "2009-aime-ii-3", uses: ["G1.3", "G1.8"],
      answer: "141", prompt: "Enter the integer.",
      solution: String.raw`Perpendicular lines in a rectangle: the slopes multiply to $-1$, or equal angles give similar triangles.

__In coordinates.__ Let $A=(0,0)$, $B=(100,0)$, $D=(0,d)$, so $C=(100,d)$ and $E=\left(0,\frac d2\right)$. The slopes of $AC$ and $BE$ are $\frac d{100}$ and $-\frac d{200}$. By the {{go:G1.8:thm-slope|slope rules}} their product is $-1$, so $d^2=20000$ and $d=100\sqrt2$.

__The integer.__ $141^2=19881$ and $142^2=20164$, so $141<d<142$, and the answer is $141$.

{{fig:review-perp}}

__By similarity.__ $AC\perp BE$, so $\angle ABE$ and $\angle ACB$ both complete $\angle BAC$ to $90^\circ$, and right triangles $EAB$ and $ABC$ are similar. Then $\frac{EA}{AB}=\frac{AB}{BC}$, that is, $\frac d2\cdot d=100^2$, the same equation.`
    }
  }
};
