// Geometry III · curriculum/packets/G3.12.md and tools/curriculum/verify/g3_12.py
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["geometry-3/G3.12"] = {
  title: "Geometric Synthesis",
  opening: {
    body: String.raw`Let $O$ be the circumcenter of triangle $ABC$, and let $D$ and $E$ be the midpoints of $AB$ and $BC$. Draw the circle through $B$, $D$ and $E$. The description never mentions $O$, and yet the circle passes through it.

{{item:c-open}}

The perpendicular bisectors of $AB$ and $BC$ meet at $O$, so $\angle BDO=\angle BEO=90^\circ$: both $D$ and $E$ see the segment $BO$ at a right angle ({{ref:fig:open}}). The circle through $B$, $D$, $E$ is therefore the circle on the diameter $BO$, and it contains $O$. Nobody stated this fact. It had to be recovered from the definition of $O$, and once found it decides the problem. Finding such facts is the skill of this chapter.

{{fig:open}}

Every earlier chapter had a heading that named its method. In this chapter the problems carry no such signal. The first task in each is to find what the statement hides: a relation between two quantities that look unrelated, a model in which the problem becomes routine, or a case that a natural argument drops. Section 1 builds a new result from two older ones and then uses the same habit on contest problems. Section 2 combines a planar and a spatial model in one solution. Section 3 studies solutions that stall: it names the obstruction and the change of representation that removes it, and it keeps a record of every case set aside. Section 4 is a timed set, scored first for validity and only then for speed.

### What you need

Everything in Chapters G3.1 to G3.11 may be needed, and nothing says which. The results used most often in this chapter are the signed pedal area and Euler's relation (G3.2.2–3), the difference of powers and the radical axis (G3.3.1–2), sines around a vertex and trigonometric Ceva (G3.5.1–3), poles and polars (G3.6.3–4), inversion (G3.9.1–3), the balance certificate (G3.10.2), and the box model and sections of solids (G3.11.3–6).

- The median length and Stewart's theorem (G2.5.5), and the power of a point (G2.2.5).
- The pedal area formula $[DEF]_s/[ABC]_s=(R^2-OP^2)/(4R^2)$ (G3.2.3) and $OI^2=R(R-2r)$ (G3.2.2).
- The radical axis as the set where two powers agree (G3.3.1).
- The balance certificate for weighted distance sums (G3.10.2).
- Distances from a point to a plane, and sections of a solid by a plane (G2.14.3–4, G3.11.6).`
  },
  sections: {
    "G3.12.1": {
      body: String.raw`A condition in a problem is often written in one language and used in another. A right angle at a midpoint means a circle on a diameter. A tangency means a power. Two equal areas can mean a line. The first part of this section builds a result that the volume has not stated, by joining two theorems from different chapters: the pedal area formula (G3.2.3) and the difference of powers (G3.3.1).

### Two pedal triangles

For a triangle $T$ with circumcenter $O$, circumradius $R$ and signed area $[T]_s$, let $[P_T]_s$ be the signed area of the pedal triangle of a point $P$. Define the __normalized pedal area__
$$\sigma_T(P)=\frac{4R^2\,[P_T]_s}{[T]_s}.$$
The pedal area formula says exactly that $\sigma_T(P)=R^2-OP^2$. The right side is minus the power of $P$ with respect to the circumcircle. So a normalized pedal area is a power in disguise, and two of them can be compared by comparing two powers.

:::theorem twopedal | Two pedal triangles | ; equal normalized pedal areas
Let $T_1$ and $T_2$ be triangles with circumcircles $\Gamma_1$, $\Gamma_2$, centers $O_1$, $O_2$ and radii $R_1$, $R_2$. Write $p_i(P)=O_iP^2-R_i^2$ for the power of $P$ with respect to $\Gamma_i$. Then for every point $P$,
$$\sigma_1(P)-\sigma_2(P)=p_2(P)-p_1(P).$$
Hence, if $O_1\ne O_2$, the equation $\sigma_1(P)=\sigma_2(P)$ holds exactly on the radical axis of $\Gamma_1$ and $\Gamma_2$. If $O_1=O_2$, it holds at every point when $R_1=R_2$ and at no point when $R_1\ne R_2$. Finally, with $M$ the midpoint of $O_1O_2$, the equation $\sigma_1(P)=-\sigma_2(P)$ holds exactly when
$$MP^2=\tfrac12\left(R_1^2+R_2^2\right)-\tfrac14\,O_1O_2^2.$$
:::

__Proof.__ The pedal area formula gives $\sigma_i(P)=R_i^2-O_iP^2=-p_i(P)$, and subtracting gives the identity. When the centers differ, $p_1-p_2$ is zero exactly on the radical axis (G3.3.1), and the identity turns that statement into one about $\sigma_1-\sigma_2$, in both directions. When the centers coincide, $p_2(P)-p_1(P)=R_1^2-R_2^2$ at every point, a constant that is zero or never zero. For the last statement,
$$\sigma_1+\sigma_2=R_1^2+R_2^2-\left(O_1P^2+O_2P^2\right),$$
and the median length (G2.5.5) in triangle $O_1PO_2$ gives $O_1P^2+O_2P^2=2MP^2+\tfrac12O_1O_2^2$. The same identity holds when $P$ is on the line $O_1O_2$, by expanding in coordinates. Setting the sum to zero gives the circle. $\square$

### Unsigned areas

A problem about areas usually means ordinary areas, which are absolute values. The normalized areas agree in size when $\sigma_1=\sigma_2$ or $\sigma_1=-\sigma_2$, so the locus is the union of two sets: the radical axis (or the whole plane, or nothing) and the circle about $M$. That circle is real only when the right side of its equation is positive. When the right side is $0$ it is the single point $M$, and when it is negative there is no point at all. If the two triangles also have equal circumradii and equal areas, equal normalized areas are just equal pedal areas, as in {{ref:e-twopedal}} ({{ref:fig:twopedal}}).

{{item:e-twopedal}}

{{fig:twopedal}}

{{item:c-concentric}}

{{item:c-far}}

### Hidden constraints in contest problems

{{ref:twopedal}} was an identity waiting to be noticed. Contest problems hide smaller facts of the same kind. A few signals recur.

- A perpendicular from a center to a chord meets the chord at its midpoint, so two such feet with a common point form a cyclic quadrilateral.
- A segment seen at a right angle from two points is a diameter of the circle through them.
- A circle tangent to a line at a known point turns every point of that line into a known power.
- Two medians meet at the centroid, which divides each in the ratio $2:1$.
- Data that look sufficient may be dependent; a hidden extra condition, often integrality, then decides.

{{item:e-midcircle}}

{{item:e-perp}}

{{item:e-median}}

### Practice

{{item:p-parallelogram}}

{{item:p-axis}}

{{item:p-ratio}}

{{item:p-centroid}}

{{item:p-chords}}

{{item:p-euler}}

{{item:p-bisect}}`
    },
    "G3.12.2": {
      body: String.raw`Many problems need two models at once: a planar figure inside a solid, a spatial minimum certified by a planar argument, or a length measured in a tilted plane but given through its shadow. The work is in choosing the reduction, then checking that the planar answer is realized by the solid. A planar answer that no solid realizes answers a different problem.

### A balance carried into space

The balance certificate (G3.10.2) was proved in the plane, but its proof used only one inequality. For a point $A$, a point $P\ne A$ and the unit vector $u$ from $P$ toward $A$, every point $X$ satisfies $XA\ge(A-X)\cdot u=PA+(P-X)\cdot u$, because the length of a vector is at least its component along a unit vector. That inequality holds in space, so the theorem does too.

:::corollary space | Balanced unit vectors in space | ; spatial balance
Let $A_1,\dots,A_n$ be points in space with positive weights $w_i$, and let $P$ be a point different from all of them, with $u_i$ the unit vector from $P$ toward $A_i$. If $\sum_iw_iu_i=0$, then $P$ minimizes $\sum_iw_i\,XA_i$ over all points $X$ of space.
:::

__Proof.__ Multiply the inequality for each $A_i$ by $w_i$ and add. The terms $(P-X)\cdot\sum_iw_iu_i$ cancel, and what is left is $\sum_iw_i\,XA_i\ge\sum_iw_i\,PA_i$. $\square$

The certificate is what makes a symmetric candidate a minimum. Symmetry suggests a point, often the centroid, but symmetry alone proves nothing: the corner tetrahedron of {{ref:c-corner}} has a centroid that is not the minimizer. When the unit vectors balance, the candidate is certified; when they do not, their sum points in the direction in which the sum of distances decreases fastest, and the minimum is elsewhere.

{{item:e-balance}}

{{fig:balance}}

{{item:c-corner}}

### A plane that carries the solid

A solid of revolution, or a configuration with a plane of symmetry, is often decided in one plane. The plane must contain every center and every point of contact that the argument uses. Then the solid becomes a planar figure, and the planar answer is checked against the solid.

{{item:e-torus}}

{{fig:torus}}

{{item:e-wedge}}

{{fig:wedge}}

{{item:c-balls}}

### A tilted plane and its shadow

Projection to the floor keeps incidence: lines go to lines, parallel lines stay parallel, midpoints stay midpoints and a closed path stays closed. It does not keep lengths. A tilted plane has its own metric, and a planar test, such as whether four points form a square or what square encloses a figure, must be run in that metric, not on the floor.

:::lemma shadow | Lengths from a shadow | ; shadow metric
Let $\Pi$ be the plane $z=x\tan\theta$ with $0\le\theta<90^\circ$, so the point of $\Pi$ above $(x,y)$ is $(x,y,x\tan\theta)$. The distance in $\Pi$ between the points above $(x_1,y_1)$ and $(x_2,y_2)$ is
$$\sqrt{(x_1-x_2)^2\sec^2\theta+(y_1-y_2)^2},$$
and the area of a region of $\Pi$ is $\sec\theta$ times the area of its shadow.
:::

__Proof.__ The squared distance is $\Delta x^2+\Delta y^2+\Delta x^2\tan^2\theta=\Delta x^2\sec^2\theta+\Delta y^2$. So the map $(x,y)\mapsto(x\sec\theta,y)$ carries the shadow, with lengths measured in $\Pi$, to an ordinary plane with ordinary lengths. It stretches the $x$-direction by $\sec\theta$ and leaves the $y$-direction alone, so it multiplies areas by $\sec\theta$. $\square$

In these coordinates $(u,y)=(x\sec\theta,y)$ every planar test applies unchanged ({{ref:fig:tilt}}).

{{item:e-tilt}}

{{fig:tilt}}

{{item:c-tilt}}

### Practice

{{item:p-holes}}

{{item:p-hexprism}}

{{item:p-revolve}}

{{item:p-tilt}}

{{item:p-simplex}}

{{item:p-pyramid}}`
    },
    "G3.12.3": {
      body: String.raw`A stalled solution is one with an obstruction: an equation with one unknown too many, a case that will not close, a sign dropped along the way. More algebra rarely removes it. What removes it is a change of representation, such as angles in place of sides or a power in place of a length. The other half of recovering is bookkeeping: every case set aside is written down with its reason, so that none is lost.

### A false start and two complete routes

{{item:e-antipar}}

{{fig:antipar}}

The obstruction in the first route was not the size of the algebra. It was that the unknown $b$ entered through Heron's formula and the answer needed an angle, so the angle had to be recovered from $b$ again. Each repaired route kept the quantity the answer needs, an angle or a product along a line, from start to finish.

### A strong tool that adds work

A general method can be heavier than the problem needs. The tool may be right, and the problem may still have a special feature that makes a plain method shorter.

{{item:e-mixt}}

{{fig:mixt}}

{{item:c-plain}}

### Recovering every case

A synthetic argument usually assumes a generic picture: four distinct points, a point between two others. Each assumption is a case split, and the special case often gives a second answer. The record of a solution lists each assumption, the case it excludes and what happens there.

{{item:e-cases}}

{{fig:cases}}

{{item:c-lost}}

### Practice

The problems that follow carry no titles and no hints about the representation. In each, write down the first approach, the place it stalls if it does, and every case that the final argument sets aside.

{{item:p-trap}}

{{item:p-square}}

{{item:p-pent}}

{{item:p-isoc}}

{{item:p-incenter}}

{{item:p-equi}}

Before the timed set of Section 4, return to each problem of this section and recover every case that its solution set aside: the placement of $E$ and $F$ on one side of the center line and the second root in {{ref:p-square}}, the inscribed angles of $60^\circ$ and $120^\circ$ in {{ref:p-equi}}, and the acuteness of the triangle in {{ref:p-incenter}}. A case recovered now is a case that will not be lost under time.`
    },
    "G3.12.4": {
      body: String.raw`The timed set comes only after the untimed work of Sections 1 to 3. Its problems are interleaved from the whole volume, and nothing in their order or wording names a method. Speed matters less than validity: a fast answer whose final check was skipped is not yet an answer.

### A log for each problem

For each problem, keep four entries apart.

| Entry | What to record |
| --- | --- |
| First choice | the representation or tool tried first |
| Decisive deduction | the one step that fixed the answer |
| Time | minutes from reading to answer |
| Final check | the condition verified at the end |

The first choice and the decisive deduction are separate because they are often different: the first idea gets started, a later one finishes. The final check is separate because it is the step most often skipped. It asks whether the configuration exists, whether a rejected root was rejected for a reason, and whether the answer has the requested form. {{ref:e-log}} shows a complete log.

{{item:e-log}}

{{fig:log}}

{{item:c-valid}}

### Scoring

Score each problem in two passes. First, validity: one point if the answer is right and the final check is recorded, nothing otherwise. Second, and only among valid answers, time. A set with seven valid answers in long times is better than eight answers of which two were never checked.

{{item:c-score}}

### Revisiting a failed choice

After the timed set below, return to each problem whose first choice failed, or whose log is incomplete. Change one hypothesis and solve again with the same log. The point is not the new answer. It is whether the decisive deduction still works, or which step it now needs. The last Practice Problem does this for {{ref:e-log}}.

### Practice

The first eight problems are the timed set. Allow $100$ minutes for them, in any order, and fill in the log for each. The last problem is for afterwards.

{{item:p-rhombus}}

{{item:p-diagonals}}

{{item:p-twin}}

{{item:p-kite}}

{{item:p-arbelos}}

{{item:p-tangent}}

{{item:p-quad}}

{{item:p-fourcircles}}

{{item:p-revisit}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

- A normalized pedal area is minus a power, so two of them agree on the radical axis, agree everywhere or nowhere when the centers coincide, and are opposite on a circle about the midpoint of the centers ({{ref:twopedal}}).
- Many conditions hide a fixed relation: a right angle at a midpoint gives a diameter, a tangency gives a power, two medians give the centroid, and dependent data leave a hidden condition such as integrality to decide.
- The balance certificate holds in space, and it is what turns a symmetric candidate into a minimum ({{ref:space}}).
- A plane through every center and point of contact carries a solid of revolution or a symmetric configuration.
- A tilted plane has the metric of its shadow stretched by $\sec\theta$ across the tilt; planar tests must use that metric ({{ref:shadow}}).
- A stalled solution is repaired by a change of representation that keeps the quantity the answer needs, and a strong general tool can be slower than a plain method that uses a special feature.
- Every synthetic argument assumes a generic picture, and each assumption is a case to recover.
- A timed solution is logged as first choice, decisive deduction, time and final check, and scored for validity before speed.

### Signals to look for

- Two areas, two lengths or two angles that look unrelated: write each in terms of a power, a distance from a center, or a common angle.
- A perpendicular from a center: the foot is a midpoint, and the center sees it at a right angle.
- A tangent line at a named point: every point of that line has a known power.
- Medians, or a point dividing a segment in a fixed ratio: the centroid, or a homothety about a midpoint.
- Data that seem to determine the figure twice: look for a hidden extra condition.
- A sum of distances in space: look for a point where the unit vectors balance.
- A solid with an axis or a plane of symmetry: cut through every center.
- A figure in a tilted plane described by its shadow: stretch across the tilt before measuring.
- An equation with an unknown the answer does not need: change to a representation that does not carry it.
- An argument that says four points are concyclic: ask what happens when two of them coincide.

### Where this goes next

The volume review that follows revisits all twelve chapters with problems not used before, one cluster per chapter and then a mixed set. Like this chapter, it gives no method names. The logs of Section 4 are the record to keep while working through it.

### Reference cards

- [[pedal-triangle]] The pedal triangle and its area.
- [[radical-axis]] The radical axis of two circles.
- [[power-of-a-point]] Power of a point with respect to a circle.
- [[incenter-excenter-lemma]] The arc midpoint equidistant from the incenter and the vertices.
- [[cross-section-method]] Slicing a solid so that one flat picture holds the lengths that matter.
- [[point-plane-distance]] The distance from a point to a plane.
- [[casework-method]] Splitting into cases and recovering each one.`
  },
  items: {
    "c-open": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`$O$ is the circumcenter of triangle $ABC$, and $D$, $E$ are the midpoints of $AB$, $BC$. Which segment is a diameter of the circle through $B$, $D$, $E$?`,
      choices: [String.raw`$DE$`, String.raw`$AC$`, String.raw`$BO$`, String.raw`$OE$`],
      solution: String.raw`$OD$ is part of the perpendicular bisector of $AB$, so $\angle BDO=90^\circ$; likewise $\angle BEO=90^\circ$ ({{ref:fig:c-open}}). A segment seen at a right angle from a point is a diameter of the circle through that point, so $D$ and $E$ are on the circle with diameter $BO$. That circle also passes through $B$, and three points fix a circle, so it is the circle through $B$, $D$, $E$, and $BO$ is its diameter. $DE$ is half of $AC$ and is a chord, not a diameter.

{{fig:c-open}}`
    },
    "e-twopedal": {
      kind: "example",
      problem: String.raw`Let $T_1$ be the triangle with vertices $(0,0)$, $(8,0)$, $(0,6)$, and $T_2$ the triangle with vertices $(0,0)$, $(6,0)$, $(0,8)$. Find every point $P$ whose pedal triangles with respect to $T_1$ and to $T_2$ have equal areas.`,
      title: String.raw`Equal pedal areas for two triangles`,
      solution: String.raw`__Normalize.__ Both triangles are right triangles with hypotenuse $10$, so $R_1=R_2=5$, with circumcenters at the midpoints of the hypotenuses: $O_1=(4,3)$ and $O_2=(3,4)$. Both have area $24$ and the same orientation. So $\sigma_i(P)=\tfrac{100}{24}[P_i]_s$ with the same factor, and the pedal areas are equal in size exactly when $\sigma_1=\sigma_2$ or $\sigma_1=-\sigma_2$.

__Equal signs.__ The centers differ, so by {{ref:twopedal}} $\sigma_1=\sigma_2$ exactly on the radical axis of the two circumcircles. The radii are equal, so the radical axis is the perpendicular bisector of $O_1O_2$, the line $y=x$.

__Opposite signs.__ The midpoint of $O_1O_2$ is $M=(\tfrac72,\tfrac72)$ and $O_1O_2^2=2$, so $\sigma_1=-\sigma_2$ exactly when
$$MP^2=\tfrac12(25+25)-\tfrac14\cdot2=\tfrac{49}2.$$
This is the circle about $(\tfrac72,\tfrac72)$ of radius $\tfrac7{\sqrt2}$, which passes through $(0,0)$, $(7,0)$, $(0,7)$ and $(7,7)$.

The locus is the line $y=x$ together with the circle $\left(x-\tfrac72\right)^2+\left(y-\tfrac72\right)^2=\tfrac{49}2$ ({{ref:fig:twopedal}}).

__One point on each set.__ At $P=(7,0)$, $\sigma_1=25-(9+9)=7$ and $\sigma_2=25-(16+16)=-7$: equal sizes, opposite signs. The line and the circle meet at $(0,0)$ and $(7,7)$, the two points common to both circumcircles, where both pedal triangles are flat (Simson lines).`
    },
    "c-concentric": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`Triangles $T_1$ and $T_2$ have the same circumcenter $O$, with circumradii $5$ and $3$. Where is $|\sigma_1(P)|=|\sigma_2(P)|$?`,
      choices: [String.raw`Nowhere`, String.raw`On the circle about $O$ of radius $\sqrt{17}$`, String.raw`On the circle about $O$ of radius $4$`, String.raw`At every point`],
      solution: String.raw`By {{ref:twopedal}}, $\sigma_1-\sigma_2=R_1^2-R_2^2=16$ at every point, so the signed values never agree ({{ref:fig:c-concentric}}). Opposite values need $\left(25-OP^2\right)+\left(9-OP^2\right)=0$, that is, $OP^2=17$: the circle of radius $\sqrt{17}$, the case $M=O$ of the theorem. The radius $4$ averages the radii instead of their squares.

{{fig:c-concentric}}`
    },
    "c-far": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`Triangles $T_1$ and $T_2$ have circumradii $3$ and $4$, and their circumcenters are $10$ apart. Where is $\sigma_1(P)=-\sigma_2(P)$?`,
      choices: [String.raw`On a circle about the midpoint $M$ of the centers, of radius $\sqrt{12.5}$`, String.raw`Only at $M$`, String.raw`Nowhere`, String.raw`On the radical axis`],
      solution: String.raw`By {{ref:twopedal}} the condition is $MP^2=\tfrac12(9+16)-\tfrac14\cdot100=12.5-25<0$, which no point satisfies ({{ref:fig:c-far}}). Directly: $O_1P^2+O_2P^2\ge\tfrac12O_1O_2^2=50$ at every point, so $\sigma_1+\sigma_2=25-\left(O_1P^2+O_2P^2\right)$ is always negative. The radius $\sqrt{12.5}$ drops the term $\tfrac14O_1O_2^2$, and the radical axis is where the values are equal, not opposite.

{{fig:c-far}}`
    },
    "e-midcircle": {
      kind: "example",
      slug: "2011-amc-12b-20",
      title: String.raw`A circle through the circumcenter`,
      solution: String.raw`__The hidden point.__ Let $O$ be the circumcenter. By {{ref:c-open}}, the circle through $B$, $D$, $E$ has diameter $BO$, so it passes through $O$. In the same way $\angle CEO=\angle CFO=90^\circ$, so the circle through $C$, $E$, $F$ has diameter $CO$ and also passes through $O$ ({{ref:fig:midcircle}}).

__The second intersection.__ Both circles pass through $E$ and $O$. These points differ, because $O=E$ would make $BC$ a diameter and $\angle A=90^\circ$, while $13^2+15^2\ne14^2$. Two distinct circles meet in at most two points, so $X=O$.

__The sum.__ Then $XA+XB+XC=3R$. Heron's formula gives area $\sqrt{21\cdot8\cdot7\cdot6}=84$, so
$$R=\frac{abc}{4K}=\frac{13\cdot14\cdot15}{336}=\frac{65}8,$$
and $XA+XB+XC=\dfrac{195}8$, choice $\boxed{\text{C}}$.

{{fig:midcircle}}`
    },
    "e-perp": {
      kind: "example",
      slug: "2024-aime-ii-10",
      title: String.raw`A perpendicular that makes a midpoint`,
      solution: String.raw`__Euler.__ $OI^2=R(R-2r)=13\cdot1=13$ (G3.2.2). Since $IA\perp OI$, triangle $OIA$ has a right angle at $I$, and
$$AI^2=OA^2-OI^2=169-13=156.$$

__The hidden midpoint.__ Line $AI$ meets the circumcircle again at $M$, the midpoint of arc $BC$. The foot of the perpendicular from $O$ to the chord $AM$ is the midpoint of $AM$, and that foot is $I$. So $IM=AI$ ({{ref:fig:perp}}). By the [[incenter-excenter-lemma]], $M$ is also the midpoint of $II_A$, where $I_A$ is the excenter opposite $A$. So
$$AI_A=AI+IM+MI_A=3\,AI.$$

__The product.__ $\angle BAI=\angle I_AAC=\tfrac A2$. Also $\angle AIB=180^\circ-\tfrac A2-\tfrac B2=90^\circ+\tfrac C2$, and $\angle ACI_A=C+\tfrac12(180^\circ-C)=90^\circ+\tfrac C2$, because $CI_A$ bisects the exterior angle at $C$. So triangles $ABI$ and $AI_AC$ are similar, $\dfrac{AB}{AI_A}=\dfrac{AI}{AC}$, and
$$AB\cdot AC=AI\cdot AI_A=3\,AI^2=\boxed{468}.$$

__The triangle exists.__ Such a triangle exists: $\sin\tfrac A2=\dfrac r{AI}=\dfrac6{\sqrt{156}}$ fixes $A$, and $r=4R\sin\tfrac A2\sin\tfrac B2\sin\tfrac C2$ then has a solution for $B$ and $C$. Built in coordinates, it has $AB\cdot AC=468$.

{{fig:perp}}`
    },
    "e-median": {
      kind: "example",
      slug: "2002-aime-i-13",
      title: String.raw`Two medians and a power`,
      solution: String.raw`__Sides.__ Let $a=BC$ and $b=CA$, with $c=AB=24$. The median lengths (G2.5.5) give
$$\begin{aligned}4\cdot18^2&=2b^2+2c^2-a^2,\\4\cdot27^2&=2a^2+2b^2-c^2.\end{aligned}$$
So $2b^2-a^2=144$ and $2a^2+2b^2=3492$, giving $a^2=1116$ and $b^2=630$.

__The hidden power.__ $E$ is the midpoint of $AB$ and lies on the chord $CF$. Its power gives $EC\cdot EF=EA\cdot EB=144$, so $EF=\tfrac{144}{27}=\tfrac{16}3$ ({{ref:fig:median}}).

__The angle at $E$.__ In triangle $AEC$, with $AE=12$, $EC=27$, $AC^2=630$,
$$\cos\angle AEC=\frac{144+729-630}{2\cdot12\cdot27}=\frac38,$$
so $\sin\angle AEF=\sin\angle AEC=\tfrac{\sqrt{55}}8$.

__The area.__ $E$ is the midpoint of $AB$, so $[AFB]=2[AEF]=AE\cdot EF\sin\angle AEF=12\cdot\tfrac{16}3\cdot\tfrac{\sqrt{55}}8=8\sqrt{55}$. So $m+n=\boxed{63}$.

{{fig:median}}`
    },
    "p-parallelogram": {
      kind: "practice",
      slug: "2025-smt-general-21",
      answer: "2sqrt(21)",
      solution: String.raw`$P$ is the midpoint of both diagonals, and $PD=PQ+QD=4$, so $BD=8$, $BP=4$ and $BQ=7$. The line $BD$ meets $\omega$ at $P$ and $Q$, so the powers of $D$ and $B$ with respect to $\omega$ are
$$\begin{aligned}DA^2-AP^2&=DQ\cdot DP=4,\\BA^2-AP^2&=BQ\cdot BP=28.\end{aligned}$$
So $AB^2-AD^2=24$. The parallelogram law $AC^2+BD^2=2AB^2+2AD^2$ adds nothing: with $AC=2AP$ it reduces to $4AP^2+64=4AP^2+64$. The data are dependent, and the hidden condition is integrality ({{ref:fig:parallelogram}}).

$(AB-AD)(AB+AD)=24$ with both factors of the same parity gives $(AB,AD)=(7,5)$ or $(5,1)$. Sides $5$, $1$ and $BD=8$ fail the triangle inequality in triangle $ABD$, so $AB=7$, $AD=5$. Then $AP^2=AD^2-4=21$ and $AC=2AP=\boxed{2\sqrt{21}}$.

Triangle $ABD$ with sides $7$, $5$, $8$ exists, and building it in coordinates puts $Q$ on segment $PD$ with $PQ=3$ and $QD=1$.

{{fig:parallelogram}}`
    },
    "p-axis": {
      kind: "practice",
      problem: String.raw`For the triangles $T_1$ and $T_2$ of {{ref:e-twopedal}}, how many points $P$ on the $x$-axis have pedal triangles of equal area with respect to $T_1$ and $T_2$?`,
      answer: "2",
      solution: String.raw`The locus found in {{ref:e-twopedal}} is the line $y=x$ and the circle $\left(x-\tfrac72\right)^2+\left(y-\tfrac72\right)^2=\tfrac{49}2$ ({{ref:fig:twopedal}}). The line meets the $x$-axis at $(0,0)$. The circle meets it where $\left(x-\tfrac72\right)^2=\tfrac{49}4$, at $x=0$ and $x=7$. The origin lies on both parts of the locus, so the points are $(0,0)$ and $(7,0)$: $\boxed{2}$ points. Counting three counts the origin twice.`
    },
    "p-ratio": {
      kind: "practice",
      problem: String.raw`Let $T_1$ have vertices $(0,0)$, $(8,0)$, $(0,6)$ and $T_3$ have vertices $(0,0)$, $(4,0)$, $(0,4)$. The point $P=(1,y)$ satisfies $25[P_1]_s=24[P_3]_s$, where $[P_i]_s$ is the signed area of the pedal triangle of $P$ with respect to $T_i$. Find $y$.`,
      answer: "-2",
      solution: String.raw`For $T_1$, $R_1=5$ and the area is $24$, so $\sigma_1=\tfrac{100}{24}[P_1]_s=\tfrac{25}6[P_1]_s$. For $T_3$, $R_3=2\sqrt2$ and the area is $8$, so $\sigma_3=\tfrac{32}8[P_3]_s=4[P_3]_s$. The condition $25[P_1]_s=24[P_3]_s$ says exactly $\tfrac{25}6[P_1]_s=4[P_3]_s$, that is, $\sigma_1=\sigma_3$.

The centers $(4,3)$ and $(2,2)$ differ, so by {{ref:twopedal}} $P$ is on the radical axis. The circumcircles are $x^2+y^2-8x-6y=0$ and $x^2+y^2-4x-4y=0$, and the powers agree where $-4x-2y=0$, that is, $y=-2x$. At $x=1$, $y=\boxed{-2}$.

Both circles pass through the origin, so the radical axis is their common chord. Its other end is $\left(-\tfrac45,\tfrac85\right)$, which lies on both circles and on $y=-2x$ ({{ref:fig:ratio}}).

{{fig:ratio}}`
    },
    "p-centroid": {
      kind: "practice",
      slug: "2014-hmmt-february-geometry-8",
      answer: "600/73",
      solution: String.raw`Since $6^2+8^2=10^2$, the right angle is at $A$. Put $A=(0,0)$, $B=(6,0)$, $C=(0,8)$, so $M=(3,0)$ and $N=(3,4)$, and $AN=5$.

__The hidden point.__ $AN$ and $CM$ are medians, so they meet at the centroid $G$, with $GA=\tfrac23\cdot5=\tfrac{10}3$ and $GM=\tfrac13CM=\tfrac{\sqrt{73}}3$. The circle through $A$, $M$, $Y$ is tangent to line $AN$ at $A$, and $G$ is on that line and on line $MY$. Its power gives $GM\cdot GY=GA^2$, so
$$GY=\frac{100/9}{\sqrt{73}/3}=\frac{100}{3\sqrt{73}},$$
with $Y$ on the same side of $G$ as $M$ ({{ref:fig:centroid}}).

__The area.__ The angle $\varphi$ between $AN$ and $CM$ has $\sin\varphi=\dfrac{|3\cdot(-8)-4\cdot3|}{5\sqrt{73}}=\dfrac{36}{5\sqrt{73}}$, from the directions $(3,4)$ and $(3,-8)$. The distance from $Y$ to line $AN$ is $GY\sin\varphi$, so
$$[NAY]=\tfrac12\cdot5\cdot\frac{100}{3\sqrt{73}}\cdot\frac{36}{5\sqrt{73}}=\boxed{\frac{600}{73}}.$$

{{fig:centroid}}`
    },
    "p-chords": {
      kind: "practice",
      slug: "2011-aime-ii-10",
      answer: "57",
      hints: [String.raw`At which two points does the segment $OP$ subtend a right angle?`],
      solution: String.raw`Let $M_1$ and $M_2$ be the midpoints of $AB$ and $CD$. Then $OM_1=\sqrt{625-225}=20$ and $OM_2=\sqrt{625-49}=24$, and $M_1M_2=12$.

__The hidden circle.__ $OM_1\perp AB$ and $OM_2\perp CD$, and $P$ is on both chords, so $\angle OM_1P=\angle OM_2P=90^\circ$. The points $M_1$, $M_2$ are on the circle with diameter $OP$, which is the circumcircle of triangle $OM_1M_2$ ({{ref:fig:chords}}).

__The diameter.__ In triangle $OM_1M_2$,
$$\cos\angle M_1OM_2=\frac{400+576-144}{2\cdot20\cdot24}=\frac{13}{15},$$
so $\sin\angle M_1OM_2=\tfrac{2\sqrt{14}}{15}$ and, by the law of sines,
$$OP^2=\left(\frac{12}{\sin\angle M_1OM_2}\right)^2=\frac{144\cdot225}{56}=\frac{4050}7.$$
Then $m+n=4057$, and the remainder is $\boxed{57}$.

__$P$ is on both chords.__ Placing the chords with these midpoints puts $P$ at distance less than $15$ from $M_1$ and less than $7$ from $M_2$, so $P$ is on both chords, not only on their lines.

{{fig:chords}}`
    },
    "p-euler": {
      kind: "practice",
      slug: "2017-hmmt-february-geometry-8",
      answer: "(17+sqrt(51))/34",
      hints: [String.raw`Which segment from $A$ has length $r/\sin\frac A2$, and how short can it be when $OI$ is known?`],
      solution: String.raw`$OI^2=R(R-2r)=17\cdot3=51$ (G3.2.2). The distance from $I$ to side $AB$ is $r$, so $AI=\dfrac r{\sin\frac A2}$, and maximizing $\sin\tfrac A2$ means minimizing $AI$. By the triangle inequality in $A$, $I$, $O$,
$$AI\ge AO-OI=17-\sqrt{51},$$
so
$$\begin{aligned}\sin\frac A2&\le\frac7{17-\sqrt{51}}\\&=\frac{7\left(17+\sqrt{51}\right)}{238}=\frac{17+\sqrt{51}}{34}.\end{aligned}$$

__Equality.__ It needs $I$ on segment $AO$. Then the bisector from $A$ passes through $O$ and through the arc midpoint of $BC$, so it is the perpendicular bisector of $BC$, and $AB=AC$ ({{ref:fig:euler}}). For an isosceles triangle with apex $A$ and $s=\sin\tfrac A2$, $\sin^2\tfrac B2=\tfrac12\left(1-\cos B\right)=\tfrac12(1-s)$, so
$$r=4R\sin\frac A2\sin^2\frac B2=34\,s(1-s).$$
With $s=\dfrac{17+\sqrt{51}}{34}$, $s(1-s)=\dfrac{289-51}{34^2}=\dfrac7{34}$, so $r=7$. The bound is attained, and the maximum is $\boxed{\dfrac{17+\sqrt{51}}{34}}$.

{{fig:euler}}`
    },
    "p-bisect": {
      kind: "practice",
      slug: "2009-hmmt-february-geometry-9",
      answer: "14",
      hints: [String.raw`$P$ is a familiar center. Which formula gives its distance from $A$ in terms of $b$, $c$ and $s$?`],
      solution: String.raw`The bisectors of $\angle B$ and $\angle C$ meet at the incenter, so $P=I$. With $b=5$, $c=16$ and the unknown $a=BC$, $AI=\dfrac{s-a}{\cos\frac A2}$ and $\cos^2\dfrac A2=\dfrac{s(s-a)}{bc}$, so
$$AI^2=\frac{bc\,(s-a)}s.$$
With $AI^2=16$ and $bc=80$, $\dfrac{s-a}s=\dfrac15$, so $4s=5a$. Since $2s=a+21$, this gives $2a+42=5a$ and $a=\boxed{14}$ ({{ref:fig:bisect}}).

The sides $14$, $5$, $16$ form a triangle, and the relation is linear in $a$, so there is no other value. In coordinates the incenter of this triangle is at distance $4$ from $A$.

{{fig:bisect}}`
    },
    "e-balance": {
      kind: "example",
      slug: "2017-aime-ii-15",
      title: String.raw`A balanced center in space`,
      solution: String.raw`__A box.__ Opposite edges are equal in pairs, so the tetrahedron sits in a box with its edges as face diagonals (G3.11.3). With box edges $p$, $q$, $r$,
$$\begin{aligned}p^2+q^2&=52^2,\\q^2+r^2&=28^2,\\r^2+p^2&=44^2.\end{aligned}$$
Adding, $p^2+q^2+r^2=2{,}712$, so $p^2=1{,}928$, $q^2=776$ and $r^2=8$.

__A candidate.__ Symmetry suggests the center $G$ of the box. With $G$ at the origin and the box edges along the axes, the vertices are $\tfrac12(p,q,r)$, $\tfrac12(p,-q,-r)$, $\tfrac12(-p,q,-r)$ and $\tfrac12(-p,-q,r)$ ({{ref:fig:balance}}). Each is at distance $\tfrac12\sqrt{2{,}712}=\sqrt{678}$ from $G$.

__The certificate.__ The four position vectors add to zero and have equal lengths, so the four unit vectors from $G$ toward the vertices add to zero. By {{ref:space}}, $G$ minimizes $f$, and the least value is
$$f(G)=4\sqrt{678}.$$
Since $678=2\cdot3\cdot113$ has no square factor, $m+n=4+678=\boxed{682}$.

Symmetry proposed $G$, and the balance certified it.`
    },
    "c-corner": {
      kind: "checkpoint",
      answer: "D",
      q: String.raw`The tetrahedron with vertices $O=(0,0,0)$, $(1,0,0)$, $(0,1,0)$, $(0,0,1)$ has centroid $G=\left(\tfrac14,\tfrac14,\tfrac14\right)$. Does $G$ minimize the sum of distances to the four vertices?`,
      choices: [String.raw`Yes: the unit vectors from $G$ to the vertices add to zero`, String.raw`Yes: $G$ is fixed by every symmetry of the tetrahedron`, String.raw`No: the sum decreases as $X$ moves from $G$ away from $O$`, String.raw`No: the sum decreases as $X$ moves from $G$ toward $O$`],
      solution: String.raw`The unit vector from $G$ toward $O$ is $-\tfrac1{\sqrt3}(1,1,1)$, and toward $(1,0,0)$ it is $\tfrac1{\sqrt{11}}(3,-1,-1)$; the other two are similar ({{ref:fig:c-corner}}). The four add to $\left(\tfrac1{\sqrt{11}}-\tfrac1{\sqrt3}\right)(1,1,1)$, which is not zero and points toward $O$. Moving $X$ a small step $v$ changes each distance at the rate $-u_i\cdot v$, so the sum changes at the rate $-\left(\sum u_i\right)\cdot v$, which is negative when $v$ points toward $O$. The symmetries fix the whole line $x=y=z$, so symmetry does not single out $G$.

{{fig:c-corner}}`
    },
    "e-torus": {
      kind: "example",
      slug: "2024-aime-ii-8",
      title: String.raw`A section through the axis`,
      solution: String.raw`__The plane.__ The sphere's center $O$ is on the axis of the torus, so a plane through the axis contains $O$, the centers of the tube's circular sections, and the point of contact. In that plane the sphere is a circle of radius $11$ about $O$, and the torus is two circles of radius $3$ whose centers are $6$ from the axis ({{ref:fig:torus}}).

__Inside.__ Internal tangency puts the tube center $C$ at distance $11-3=8$ from $O$, and the contact point $T$ on ray $OC$ at distance $11$. The distance from $C$ to the axis is $6$, so by similar triangles the distance from $T$ to the axis is
$$r_i=11\cdot\frac68=\frac{33}4.$$

__Outside.__ External tangency gives $OC=11+3=14$, with $T$ on segment $OC$ at distance $11$ from $O$, so
$$r_o=11\cdot\frac6{14}=\frac{33}7.$$

Then $r_i-r_o=\tfrac{33}4-\tfrac{33}7=\tfrac{99}{28}$, and $m+n=\boxed{127}$.`
    },
    "e-wedge": {
      kind: "example",
      slug: "2021-aime-ii-10",
      title: String.raw`Three spheres between two planes`,
      solution: String.raw`__The bisecting plane.__ Each sphere touches both $\mathcal P$ and $\mathcal Q$, so its center is equidistant from them and lies on the half-plane bisecting the dihedral angle between them. Let that angle be $\varphi$. A center at distance $d$ from $\ell$ has radius $d\sin\tfrac\varphi2$.

__The planar figure.__ In the bisecting half-plane, take $\ell$ as the horizontal axis. The two large centers are at the same distance $d_1=\dfrac{36}{\sin\varphi/2}$ from $\ell$ and $72$ apart, at $(\pm36,d_1)$. The small center is $49$ from each, so it is on the perpendicular bisector, at $(0,d_3)$ with $d_3=\dfrac{13}{\sin\varphi/2}$. Then $36^2+(d_1-d_3)^2=49^2$, so
$$d_1-d_3=\sqrt{1{,}105}=\frac{23}{\sin\varphi/2},$$
and $\sin\tfrac\varphi2=\tfrac{23}{\sqrt{1{,}105}}$, $\cos\tfrac\varphi2=\tfrac{24}{\sqrt{1{,}105}}$.

__Back to space.__ The small sphere touches $\mathcal P$ at the foot of its center. In the section perpendicular to $\ell$ through that center ({{ref:fig:wedge}}), the foot is at distance $13\cot\tfrac\varphi2=13\cdot\tfrac{24}{23}=\tfrac{312}{23}$ from $\ell$. So $m+n=\boxed{335}$.

__The centers exist.__ In coordinates, centers at $(\pm36,d_1)$ and $(0,d_3)$ on the bisecting plane are $72$, $49$, $49$ apart and at distances $36$, $36$, $13$ from both planes.`
    },
    "c-balls": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`Two balls of radii $3$ and $5$ rest on a table and touch each other. How far apart are the points where they touch the table?`,
      choices: [String.raw`$2$`, String.raw`$\sqrt{34}$`, String.raw`$2\sqrt{15}$`, String.raw`$8$`],
      solution: String.raw`The vertical plane through the two centers contains both points of contact with the table and the point where the balls touch, so it carries the whole configuration. In it the centers are at heights $3$ and $5$ and $3+5=8$ apart, so their horizontal distance, which is the distance between the points of contact, is $\sqrt{8^2-2^2}=\sqrt{60}=2\sqrt{15}$. The value $8$ is the distance between the centers, and $2$ is the difference of the heights ({{ref:fig:balls}}).

{{fig:balls}}`
    },
    "e-tilt": {
      kind: "example",
      problem: String.raw`The plane $\Pi$ is $z=\tfrac34x$. (a) The points of $\Pi$ above $(0,0)$, $\left(\tfrac{12}5,4\right)$, $\left(-\tfrac45,7\right)$ and $\left(-\tfrac{16}5,3\right)$ are the vertices of a quadrilateral $Q$. What is $Q$, and what is its area? (b) The points of $\Pi$ above $(0,0)$, $(8,0)$ and $(4,6)$ form a triangle $T$. Find the side of the smallest square in $\Pi$ that contains $T$ and has a pair of horizontal sides.`,
      title: String.raw`A square in a tilted plane`,
      solution: String.raw`Here $\tan\theta=\tfrac34$ and $\sec\theta=\tfrac54$. By {{ref:shadow}}, the coordinates $(u,y)=\left(\tfrac54x,y\right)$ measure $\Pi$ as an ordinary plane. The horizontal direction of $\Pi$ is the $y$-direction, since $z$ does not change along it.

__(a)__ The vertices become $(0,0)$, $(3,4)$, $(-1,7)$ and $(-4,3)$. The sides are $(3,4)$, $(-4,3)$, $(-3,-4)$ and $(4,-3)$: all of length $5$, and consecutive ones perpendicular. So $Q$ is a square of side $5$ and area $25$ ({{ref:fig:tilt}}). On the floor the shadow has sides of lengths $\tfrac{\sqrt{544}}5$ and $\tfrac{\sqrt{481}}5$, so the floor test says it is not a square; it is the wrong metric. The shadow's area, $20$ by the shoelace formula, is $25\cos\theta$, as the lemma says.

__(b)__ The vertices become $(0,0)$, $(10,0)$, $(5,6)$. A square with sides along the $u$- and $y$-directions contains a set exactly when its side is at least the set's width in each direction (G3.10.6). The widths are $10$ and $6$, so the side is $\boxed{10}$. The floor triangle has widths $8$ and $6$, and reading the shadow would give $8$, too small.`
    },
    "c-tilt": {
      kind: "checkpoint",
      answer: "D",
      q: String.raw`A segment lies in the plane $z=\tfrac34x$. Its shadow on the floor runs $4$ units in the $x$-direction and $0$ in the $y$-direction. How long is the segment?`,
      choices: [String.raw`$3$`, String.raw`$4$`, String.raw`$\tfrac{16}5$`, String.raw`$5$`],
      solution: String.raw`The segment rises $\tfrac34\cdot4=3$ while it runs $4$, so its length is $\sqrt{16+9}=5$, which is $4\sec\theta$ ({{ref:fig:c-tilt}}). The value $\tfrac{16}5$ multiplies by $\cos\theta$ instead of dividing, and $4$ reads the shadow as the segment.

{{fig:c-tilt}}`
    },
    "p-holes": {
      kind: "practice",
      slug: "2020-aime-i-6",
      answer: "173",
      solution: String.raw`A sphere of radius $R$ resting in a hole of radius $\rho$ touches the rim, which is at distance $R$ from its center, so the center is $\sqrt{R^2-\rho^2}$ above the board. The vertical plane through the two hole centers contains both sphere centers and their point of contact ({{ref:fig:holes}}). In it, the centers are $7$ apart horizontally and $\sqrt{R^2-1}-\sqrt{R^2-4}$ apart vertically, and $2R$ apart in all:
$$49+\left(\sqrt{R^2-1}-\sqrt{R^2-4}\right)^2=4R^2.$$
With $u=R^2$ this is $44-2u=2\sqrt{(u-1)(u-4)}$. Squaring, $(22-u)^2=u^2-5u+4$, so $39u=480$ and $u=\tfrac{160}{13}$. The squared equation is valid because $22-u>0$ there. So $m+n=\boxed{173}$.

{{fig:holes}}`
    },
    "p-hexprism": {
      kind: "practice",
      slug: "2016-aime-i-4",
      answer: "108",
      solution: String.raw`Let $B$ and $C$ be the neighbors of $A$ in its base and $D$ the neighbor above $A$. The face in the base is $ABC$, and the face not containing $A$ is $BCD$, so the dihedral angle is along $BC$. In the base, $AB=AC=12$ and $\angle BAC=120^\circ$, so the foot $N$ of the perpendicular from $A$ to $BC$ is the midpoint of $BC$, with $AN=12\cos60^\circ=6$. Triangle $DBC$ is isosceles, so $DN\perp BC$ as well, and $\angle DNA$ is the dihedral angle ({{ref:fig:hexprism}}). Then $\tan60^\circ=\dfrac h6$, so $h=6\sqrt3$ and $h^2=\boxed{108}$.

{{fig:hexprism}}`
    },
    "p-simplex": {
      kind: "practice",
      slug: "2016-bmt-geometry-8",
      answer: "sqrt(7)/4",
      solution: String.raw`Place the vertices at $\tfrac1{\sqrt2}\mathbf e_1,\dots,\tfrac1{\sqrt2}\mathbf e_8$ in $8$-dimensional space. Any two are at distance $\sqrt{\tfrac12+\tfrac12}=1$, and all eight lie in the $7$-dimensional hyperplane where the coordinates add to $\tfrac1{\sqrt2}$, which is the space of the simplex. The point of that hyperplane equidistant from all eight is fixed by every permutation of the coordinates, so it is the centroid $c$, with every coordinate $\tfrac1{8\sqrt2}$. Then
$$d^2=\left(\frac7{8\sqrt2}\right)^2+7\left(\frac1{8\sqrt2}\right)^2=\frac{49+7}{128}=\frac7{16},$$
and $d=\boxed{\dfrac{\sqrt7}4}$.

The same computation for $n+1$ vertices gives $d^2=\dfrac n{2(n+1)}$: $\tfrac13$ for the triangle and $\tfrac38$ for the regular tetrahedron, as in Chapter G3.11.`
    },
    "p-tilt": {
      kind: "practice",
      problem: String.raw`The plane $\Pi$ is $z=x\tan\theta$ with $0<\theta<90^\circ$. The points of $\Pi$ above $(0,0)$, $(6,0)$ and $(3,5)$ form a triangle, and the smallest square in $\Pi$ that contains it and has a pair of horizontal sides has side $10$. Find $\tan\theta$.`,
      answer: "4/3",
      solution: String.raw`In the coordinates $(u,y)=(x\sec\theta,y)$ of {{ref:shadow}} the triangle has vertices $(0,0)$, $(6\sec\theta,0)$ and $(3\sec\theta,5)$, with widths $6\sec\theta$ and $5$ ({{ref:fig:ptilt}}). The smallest such square has side $\max(6\sec\theta,5)=10$. Since $5<10$, the width across the tilt decides: $\sec\theta=\tfrac53$, so $\tan\theta=\sqrt{\tfrac{25}9-1}=\boxed{\dfrac43}$.

{{fig:ptilt}}`
    },
    "p-pyramid": {
      kind: "practice",
      slug: "1998-hmmt-february-geometry-7",
      answer: "28",
      hints: [String.raw`What does $EY\perp YR$ say about $EY^2+YR^2$, and which pairs of the four lengths can be $EY$ and $YR$?`],
      solution: String.raw`__The base.__ $E$ and $R$ are opposite corners of the rectangle, so $ER$ is a diagonal, and $EY\perp YR$ gives $EY^2+YR^2=ER^2=EA^2+AR^2$. The British flag theorem holds for any point in space, so $EY^2+YR^2=AY^2+LY^2$ as well. Among $1$, $4$, $7$, $8$ the only split into two pairs with equal sums of squares is $1^2+8^2=4^2+7^2=65$. So $EA^2+AR^2=65$ with integer sides: the base is $1\times8$ or $4\times7$.

__The $1\times8$ base fails.__ Across each side of length $1$, the two edges from $Y$ differ by at most $1$, by the triangle inequality. That needs the four lengths to split into two pairs, each differing by at most $1$. Only $7$ and $8$ do; $1$ and $4$ differ by $3$.

__The $4\times7$ base works.__ Take $E=(0,0,0)$, $A=(4,0,0)$, $R=(4,7,0)$, $L=(0,7,0)$ and $YE=1$, $YA=4$, $YR=8$, $YL=7$. Then $Y=\left(\tfrac18,\tfrac1{14},z\right)$ with $z^2=1-\tfrac1{64}-\tfrac1{196}>0$, and the distance to $R$ is $8$ ({{ref:fig:pyramid}}). All edges are integers and $EY^2+YR^2=65=ER^2$. The area is $\boxed{28}$.

{{fig:pyramid}}`
    },
    "p-revolve": {
      kind: "practice",
      slug: "2010-aime-i-11",
      answer: "365",
      solution: String.raw`The boundary $y=10-|8-x|$ meets the line $3y-x=15$ where $3(2+x)-x=15$ for $x\le8$, giving $\left(\tfrac92,\tfrac{13}2\right)$, and where $3(18-x)-x=15$ for $x\ge8$, giving $\left(\tfrac{39}4,\tfrac{33}4\right)$. So $\mathcal R$ is the triangle with these two vertices on the axis and apex $(8,10)$.

The base on the axis has length $\sqrt{5.25^2+1.75^2}=\tfrac74\sqrt{10}$, and the apex is at distance $\dfrac{|8-30+15|}{\sqrt{10}}=\dfrac7{\sqrt{10}}$ from the axis. The foot of that perpendicular lies between the two base vertices, so revolving gives two cones on a common disk of radius $h=\tfrac7{\sqrt{10}}$, whose heights add to the base ({{ref:fig:revolve}}):
$$V=\frac\pi3h^2\cdot\frac74\sqrt{10}=\frac\pi3\cdot\frac{49}{10}\cdot\frac{7\sqrt{10}}4=\frac{343\pi}{12\sqrt{10}}.$$
So $m+n+p=343+12+10=\boxed{365}$.

{{fig:revolve}}`
    },
    "e-antipar": {
      kind: "example",
      slug: "2015-aime-ii-11",
      title: String.raw`A stalled side and two repairs`,
      solution: String.raw`__The natural start.__ The triangle has one unknown side, $b=AC$, so it is tempting to solve for $b$ first. The triangle is acute, so $\angle OBC=90^\circ-A$, and in triangle $OBQ$, right-angled at $O$,
$$BQ=\frac{OB}{\cos\angle OBQ}=\frac R{\sin A}.$$
With $R=\dfrac{abc}{4K}=\dfrac{5b}K$ and $\sin A=\dfrac{2K}{5b}$ this is $BQ=\dfrac{25b^2}{2K^2}$, and Heron's formula gives $16K^2=82b^2-b^4-81$. Setting $BQ=\tfrac92$ gives the stalled equation
$$9b^4-338b^2+729=0.$$
Its roots are $b^2=\tfrac19\left(169\pm20\sqrt{55}\right)$, and acuteness keeps the larger. The answer $BP=\dfrac R{\sin C}$ then needs $\sin C$, which has to be pulled back out of this $b$ through Heron's formula again. The obstruction is that $b$ is a quantity the answer does not need.

__Route 1: keep the angles.__ Write $R=\dfrac a{2\sin A}=\dfrac2{\sin A}$. Then $BQ=\dfrac2{\sin^2A}=\dfrac92$, so $\sin^2A=\tfrac49$. The law of sines gives $\sin C=\tfrac ca\sin A=\tfrac54\cdot\tfrac23=\tfrac56$. In the same way $\angle OBA=90^\circ-C$, so
$$BP=\frac R{\sin C}=\frac c{2\sin^2C}=\frac5{2\cdot\frac{25}{36}}=\frac{18}5.$$

__Route 2: a power.__ The tangent to the circumcircle at $B$ is perpendicular to $OB$, so it is parallel to $PQ$. By the tangent–chord angle, the tangent makes with line $BA$ the angle that $CB$ makes with $CA$; so line $PQ$ makes the same angle with $BA$, and $A$, $P$, $Q$, $C$ are concyclic ({{ref:fig:antipar}}). The power of $B$ gives
$$BP\cdot BA=BQ\cdot BC,$$
so $5\,BP=\tfrac92\cdot4$ and $BP=\tfrac{18}5$. Here $Q$ is beyond $C$ on ray $BC$ (as $BQ>BC$) and $P$ is between $B$ and $A$, so both products are taken along rays from $B$ and are positive.

So $m+n=\boxed{23}$.`
    },
    "e-mixt": {
      kind: "example",
      slug: "2006-hmmt-february-geometry-10",
      title: String.raw`Inversion or coordinates`,
      solution: String.raw`__The general tool.__ The circle $\omega$ is the $C$-mixtilinear incircle. The [[sqrt-bc-inversion]] at $C$ (inversion of radius $\sqrt{ab}$ followed by reflection in the bisector of $\angle C$) swaps $A$ and $B$, keeps the pair of lines $CA$, $CB$, and maps the circumcircle to line $AB$ (G3.9.2). A circle inside the angle, tangent to both lines and to the circumcircle, goes to a circle tangent to both lines and to line $AB$ on the far side of $AB$: the $C$-excircle. The point where $\omega$ touches $CA$ is at distance $\rho\cot\tfrac C2$ from $C$, and it goes to the point where the excircle touches line $CB$, at distance $s$ from $C$. Distances from $C$ multiply to $ab$, so
$$\rho=\frac{ab\tan\frac C2}s.$$
Here $s=77$ and $ab=33\cdot56=1{,}848$, and the angle $C$ is still needed.

__The plain route.__ Since $33^2+56^2=1{,}089+3{,}136=4{,}225=65^2$, $C=90^\circ$. Put $C=(0,0)$, $A=(56,0)$, $B=(0,33)$. The circumcircle has center $\left(28,\tfrac{33}2\right)$ and radius $\tfrac{65}2$, and $\omega$ has center $(\rho,\rho)$ ({{ref:fig:mixt}}). Internal tangency says
$$(28-\rho)^2+\left(\tfrac{33}2-\rho\right)^2=\left(\tfrac{65}2-\rho\right)^2.$$
The constant terms cancel, because $28^2+\left(\tfrac{33}2\right)^2=\left(\tfrac{65}2\right)^2$, leaving $\rho^2-24\rho=0$. So $\rho=\boxed{24}$; the root $\rho=0$ is the point $C$.

__Which to use.__ The inversion gives $\rho=\tfrac{1{,}848}{77}\tan45^\circ=24$ as well, but it needed three facts to set up. The right angle, which the general tool never used, made the coordinates almost free.`
    },
    "c-plain": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`A circle is tangent to both legs of a right triangle with legs $3$ and $4$ and internally tangent to its circumcircle. What is its radius?`,
      choices: [String.raw`$1$`, String.raw`$2$`, String.raw`$\tfrac52$`, String.raw`$3$`],
      solution: String.raw`Put the right angle at the origin and the legs on the axes. The circumcircle has center $\left(2,\tfrac32\right)$ and radius $\tfrac52$, and the circle has center $(\rho,\rho)$. Internal tangency gives $(2-\rho)^2+\left(\tfrac32-\rho\right)^2=\left(\tfrac52-\rho\right)^2$, and since $2^2+\left(\tfrac32\right)^2=\left(\tfrac52\right)^2$ this is $\rho^2-2\rho=0$, so $\rho=2$. The inversion formula of {{ref:e-mixt}} agrees: $\dfrac{ab\tan45^\circ}s=\dfrac{12}6=2$. The value $1$ is the inradius, the circle tangent to all three sides ({{ref:fig:plain}}).

{{fig:plain}}`
    },
    "e-cases": {
      kind: "example",
      slug: "2010-hmmt-february-geometry-9",
      title: String.raw`Every case of a reflection`,
      solution: String.raw`__Setup.__ $CI$ bisects $\angle C$, so $\angle BCE=30^\circ$, and in triangle $EBC$, $\angle CEB=180^\circ-70^\circ-30^\circ=80^\circ$. $BI$ bisects $\angle B$, so $\angle IBE=35^\circ$.

__A reflection.__ Reflect in line $CI$. Ray $CB$ goes to ray $CD$, so $B$ goes to a point $B'$ on ray $CD$ with $CB'=CB$. The points $I$ and $E$ are on the mirror, so $\angle IB'E=\angle IBE=35^\circ$ and $\angle IEB'=\angle IEB=80^\circ$ ({{ref:fig:cases}}).

__Case 1: $D=B'$.__ Then $\angle IDE=35^\circ$ holds automatically. The figure is symmetric in $CI$: the second tangent from $D$ to the incircle is the mirror image of line $BA$, so $A$, where the two tangents meet, is on the mirror, and $A=E$. Then $\angle CDA=\angle CBA=70^\circ$, and $\angle A=160^\circ$.

__Case 2: $D\ne B'$.__ The points $B'$ and $D$ are distinct points of line $CD$, on the same side of line $IE$, and both see $IE$ at $35^\circ$. So $I$, $E$, $B'$, $D$ are concyclic. In directed angles (G3.1.1), $\measuredangle(DI,DC)=\measuredangle(EI,EB')$, so the angle $\angle IDC$ between the lines is $80^\circ$ or $100^\circ$. Since $DI$ bisects $\angle CDA$, $\angle CDA=160^\circ$ or $200^\circ$. A tangential quadrilateral is convex, so $200^\circ$ is rejected, and $\angle CDA=160^\circ$, with $\angle A=70^\circ$.

__Record.__ Case 1 is a separate configuration, not a limit of case 2; the reflex value is rejected by convexity. A model built from the four angles finds $\angle IDE=35^\circ$ exactly at $\angle CDA=70^\circ$ and $160^\circ$. The possible measures are $\boxed{70^\circ\text{ and }160^\circ}$.`
    },
    "c-lost": {
      kind: "checkpoint",
      answer: "D",
      q: String.raw`Change the data in {{ref:e-cases}} to $\angle IDE=45^\circ$, $\angle ABC=90^\circ$ and $\angle BCD=60^\circ$. What are all possible measures of $\angle CDA$?`,
      choices: [String.raw`$120^\circ$ only`, String.raw`$90^\circ$ only`, String.raw`$60^\circ$ and $120^\circ$`, String.raw`$90^\circ$ and $120^\circ$`],
      solution: String.raw`Again $\angle IBE=45^\circ=\angle IDE$, so both cases occur. If $D=B'$, the figure is symmetric in $CI$ and $\angle CDA=\angle ABC=90^\circ$. If $D\ne B'$, the points $I$, $E$, $B'$, $D$ are concyclic. Here $\angle CEB=180^\circ-90^\circ-30^\circ=60^\circ$, so half of $\angle CDA$ is $60^\circ$ or $120^\circ$, and convexity leaves $\angle CDA=120^\circ$. Starting from "$I$, $E$, $B'$, $D$ are concyclic" would lose the first case, because it assumes four distinct points.`
    },
    "p-square": {
      kind: "practice",
      slug: "2005-aime-ii-12",
      answer: "307",
      solution: String.raw`Let $G$ be the midpoint of $AB$, the foot of the perpendicular from $O$, so $OG=450$. Measure positions on $AB$ from $G$, toward $B$: $E$ at $e$ and $F$ at $f$, with $f-e=400$. The angles $\angle GOE$ and $\angle GOF$ have tangents $\tfrac e{450}$ and $\tfrac f{450}$, and their difference is $45^\circ$:
$$\frac{450(f-e)}{450^2+ef}=1,$$
so $180000=202500+ef$ and $ef=-22500$ ({{ref:fig:square}}).

__The discarded case.__ If $E$ and $F$ were on the same side of $G$, then $ef>0$. So they are on opposite sides: $e=-m$ and $f=n$ with $m,n>0$, $m+n=400$ and $mn=22500$. Then $\{m,n\}=\{200+50\sqrt7,\,200-50\sqrt7\}$.

__The second root.__ $AE=450-m$ and $BF=450-n$, and $AE<BF$ needs $m>n$. So $n=200-50\sqrt7$ and $BF=250+50\sqrt7$; the other assignment gives $AE>BF$. So $p+q+r=250+50+7=\boxed{307}$.

{{fig:square}}`
    },
    "p-pent": {
      kind: "practice",
      slug: "2020-aime-ii-13",
      answer: "60",
      hints: [String.raw`The sides fix the five tangent lengths. What must the angles at the center of the circle add up to?`],
      solution: String.raw`__Tangent lengths.__ Let the tangent lengths at $A,B,C,D,E$ be $t_A,\dots,t_E$. Then $t_A+t_B=5$, $t_B+t_C=t_C+t_D=t_D+t_E=6$ and $t_E+t_A=7$. Adding, $t_A+\dots+t_E=15$, so $t_A=15-6-6=3$, and then $t_B=2$, $t_C=4$, $t_D=2$, $t_E=4$.

__The stall.__ The tangent lengths alone do not give the radius $r$, and so not the area $rs=15r$.

__The angles.__ At a vertex with tangent length $t$, the two tangent segments are seen from the center $I$ at the angle $2\arctan\tfrac tr$. Around $I$ these add to $360^\circ$ ({{ref:fig:pent}}):
$$\arctan\frac3r+2\arctan\frac2r+2\arctan\frac4r=180^\circ.$$
At $r=4$: $2\arctan\tfrac12=\arctan\tfrac43$, and $\arctan\tfrac34+\arctan\tfrac43=90^\circ$, while $2\arctan1=90^\circ$. The total is $180^\circ$. The left side decreases as $r$ grows, so $r=4$ is the only root, and the area is $4\cdot15=\boxed{60}$.

{{fig:pent}}`
    },
    "p-isoc": {
      kind: "practice",
      slug: "2013-aime-ii-13",
      answer: "10",
      solution: String.raw`The lengths $CE$ and $BE$ are medians of no named triangle, and Stewart's theorem leads to a system in three sides. The symmetry axis removes the obstruction. Put $C=(0,h)$, $A=(-w,0)$, $B=(w,0)$. Then $D=B+\tfrac14(C-B)=\left(\tfrac34w,\tfrac14h\right)$ and $E=\tfrac12(A+D)=\left(-\tfrac18w,\tfrac18h\right)$ ({{ref:fig:isoc}}). So
$$\begin{aligned}CE^2&=\tfrac1{64}\left(w^2+49h^2\right)=7,\\BE^2&=\tfrac1{64}\left(81w^2+h^2\right)=9.\end{aligned}$$
This is linear in $w^2$ and $h^2$: $w^2+49h^2=448$ and $81w^2+h^2=576$ give $h^2=9$ and $w^2=7$. The area is $wh=3\sqrt7$, so $m+n=\boxed{10}$.

{{fig:isoc}}`
    },
    "p-incenter": {
      kind: "practice",
      slug: "2022-cmimc-geometry-division-1-7",
      answer: "272/3",
      hints: [String.raw`What does $AI:ID$ say about $(b+c):a$, and which formula expresses $AI^2$ through $b$, $c$ and $s$?`],
      solution: String.raw`__The ratio.__ The bisector $BI$ in triangle $ABD$ gives $\dfrac{AI}{ID}=\dfrac{AB}{BD}$, and $BD=\dfrac{ac}{b+c}$ by the angle bisector theorem, so $\dfrac{AI}{ID}=\dfrac{b+c}a=\dfrac32$.

__One product.__ Then $s=\tfrac54a$ and $s-a=\tfrac14a$. The formula $AI^2=\dfrac{bc(s-a)}s$ gives $9=\tfrac15bc$, so $bc=45$.

__The sum of squares.__ In the same way $BI^2=\dfrac{ca(s-b)}s$ and $CI^2=\dfrac{ab(s-c)}s$, so
$$\begin{aligned}BI^2+CI^2&=\frac{a\left[s(b+c)-2bc\right]}s\\&=a(b+c)-\frac{2abc}s=\frac32a^2-72.\end{aligned}$$
Setting this to $64$ gives $a^2=\boxed{\dfrac{272}3}$ ({{ref:fig:incenter}}).

__The discarded check.__ The problem says the triangle is acute. Here $b+c=\tfrac32a$ and $bc=45$, so $b$ and $c$ are about $9.59$ and $4.69$, with $a\approx9.52$. The largest square, $b^2\approx92.0$, is less than $a^2+c^2\approx112.7$, so the triangle is acute, and the data are consistent.

{{fig:incenter}}`
    },
    "p-equi": {
      kind: "practice",
      slug: "2018-cmimc-geometry-7",
      answer: "8/13",
      solution: String.raw`__Areas.__ $X$ is on $DE$, so $\dfrac{BX}{XC}=\dfrac{[BDE]}{[CDE]}$, the ratio of the distances from $B$ and $C$ to line $DE$. Each area is $\tfrac12$ times two sides times the sine of the angle at $B$ or $C$, and these inscribed angles stand on the chord $DE$. Each is $60^\circ$ or $120^\circ$, depending on the arc; the sines agree in either case. So
$$\frac{BX}{XC}=\frac{BD\cdot BE}{CD\cdot CE}.$$

__Chords.__ Let the arc $AB$ be $2\beta$, so $AB=12\sin\beta$ and $\sin\beta=\tfrac56$. The points $D$ and $E$ are $120^\circ$ of arc from $A$ on either side, so $BD$ and $BE$ are $12\left|\sin(\beta-60^\circ)\right|$ and $12\left|\sin(\beta+60^\circ)\right|$ ({{ref:fig:equi}}). With $\sin(x-y)\sin(x+y)=\sin^2x-\sin^2y$,
$$BD\cdot BE=144\left|\tfrac{25}{36}-\tfrac34\right|=8.$$
For $C$, $\sin\gamma=\tfrac{11}{12}$ and $CD\cdot CE=144\left|\tfrac{121}{144}-\tfrac34\right|=13$. So $\dfrac{BX}{XC}=\boxed{\dfrac8{13}}$.

{{fig:equi}}`
    },
    "p-trap": {
      kind: "practice",
      slug: "2021-aime-i-9",
      answer: "567",
      solution: String.raw`The height is $18$, the distance from $A$ to $CD$. Two areas each have two expressions:
$$\begin{aligned}[ABD]&=\tfrac12\cdot AB\cdot18=\tfrac12\cdot BD\cdot10,\\ [ABC]&=\tfrac12\cdot AB\cdot18=\tfrac12\cdot BC\cdot15.\end{aligned}$$
So with $AB=5k$, $BD=9k$ and $BC=6k$; also $AC=BD=9k$, as the trapezoid is isosceles. Heron's formula for triangle $ABC$ with sides $5k$, $6k$, $9k$ gives $\sqrt{10k\cdot5k\cdot4k\cdot k}=10\sqrt2\,k^2$, and this equals $\tfrac12\cdot5k\cdot18=45k$. So $k=\tfrac9{2\sqrt2}$, $AB=\tfrac{45\sqrt2}4$ and $BC=\tfrac{27\sqrt2}2$ ({{ref:fig:trap}}).

The overhang on each side is $\sqrt{BC^2-18^2}=\sqrt{364.5-324}=\tfrac9{\sqrt2}$, so $CD=AB+\tfrac{18}{\sqrt2}=\tfrac{81\sqrt2}4$. Then
$$K=\frac{18}2\left(\frac{45\sqrt2}4+\frac{81\sqrt2}4\right)=\frac{567\sqrt2}2,$$
and $\sqrt2\,K=\boxed{567}$.

{{fig:trap}}`
    },
    "e-log": {
      kind: "example",
      slug: "2026-aime-ii-10",
      title: String.raw`A logged solution`,
      solution: String.raw`__First choice: powers.__ $\omega$ is tangent to $BC$ at $D$ and passes through $A$, $E$ and $F$. The powers of $B$ and $C$ give
$$BE\cdot BA=BD^2,\qquad CF\cdot CA=CD^2.$$

__The ratio.__ $AD$ bisects $\angle A$, so $BD:CD=200:225=8:9$. As $8$ and $9$ are coprime and $BD$, $CD$ are integers, $BD=8k$ and $CD=9k$ for a positive integer $k$.

__Decisive deduction.__ $AE=200-\dfrac{64k^2}{200}=200-\dfrac{8k^2}{25}$, which is an integer only if $5\mid k$. With $k=5m$,
$$BD=40m,\quad CD=45m,\quad BC=85m,$$
$$AE=200-8m^2,\quad AF=225-9m^2.$$

__Final check.__ The triangle needs $BC<AB+AC=425$, so $m\le4$. At $m=5$ the triangle is flat and $AE=AF=0$. At $m=4$: $BC=340$, $BD=160$, $CD=180$, $AE=72$, $AF=81$, all positive integers, and $25<340<425$ ({{ref:fig:log}}). The greatest value is $\boxed{340}$.

| Entry | Record |
| --- | --- |
| First choice | powers of $B$ and $C$ with respect to $\omega$ |
| Decisive deduction | $5\mid k$, so $BC=85m$ |
| Time | your minutes |
| Final check | $m=5$ is flat; $m=4$ gives positive $AE$, $AF$ |`
    },
    "c-valid": {
      kind: "checkpoint",
      answer: "B",
      q: String.raw`In {{ref:e-log}}, drop the words "greatest possible" and ask for all values of $BC$. How many are there?`,
      choices: [String.raw`$3$`, String.raw`$4$`, String.raw`$5$`, String.raw`$24$`],
      solution: String.raw`Four: $BC=85m$ for $m=1,2,3,4$, that is, $85$, $170$, $255$ and $340$. For each of them $AE=200-8m^2$ and $AF=225-9m^2$ are positive integers, and $25<BC<425$, so the triangle exists. The value $m=5$ gives integers too, but $BC=425=AB+AC$ is flat. Forgetting $5\mid k$ would leave $24$ values of $k$.`
    },
    "c-score": {
      kind: "checkpoint",
      answer: "C",
      q: String.raw`A student answers all eight problems of a timed set. Seven answers are right, and the final check is recorded for five of those seven and for the wrong one. What is the validity score?`,
      choices: [String.raw`$8$`, String.raw`$7$`, String.raw`$5$`, String.raw`$6$`],
      solution: String.raw`A problem scores a point only when the answer is right and its final check is recorded. Five problems meet both conditions. The wrong answer scores nothing, however careful its log, and the two right answers without a recorded check score nothing until the check is done.`
    },
    "p-quad": {
      kind: "practice",
      slug: "2000-aime-ii-10",
      answer: "647",
      solution: String.raw`The tangent lengths at $A$, $B$, $C$, $D$ are $19$, $26$, $37$, $23$. As in {{ref:p-pent}}, the center sees each vertex's two tangent segments at $2\arctan\tfrac tr$, and these add to $360^\circ$ ({{ref:fig:quad}}). Pair the angles: with $\alpha+\beta=180^\circ-(\gamma+\delta)$, $\tan(\alpha+\beta)=-\tan(\gamma+\delta)$, where $\tan\alpha=\tfrac{19}r$ and so on:
$$\frac{45r}{r^2-494}=-\frac{60r}{r^2-851}.$$
So $45(r^2-851)=-60(r^2-494)$, $105r^2=38295+29640=67935$, and $r^2=\boxed{647}$.

{{fig:quad}}`
    },
    "p-tangent": {
      kind: "practice",
      slug: "2009-aime-i-12",
      answer: "11",
      solution: String.raw`$AB=37$ and $CD=\tfrac{12\cdot35}{37}=\tfrac{420}{37}$, so $\omega$ has radius $\rho=\tfrac{210}{37}$. Since $CD\perp AB$ and $CD$ is a diameter, $\omega$ is tangent to $AB$ at $D$. With $AI$ and $BI$ also tangent, $\omega$ is the incircle of triangle $ABI$ ({{ref:fig:tangent}}).

Its tangent lengths are $AD=\tfrac{144}{37}$, $BD=\tfrac{1225}{37}$ and an unknown $x$ at $I$. For a triangle with tangent lengths $u$, $v$, $w$, Heron's formula and $K=\rho s$ give $\rho^2=\dfrac{uvw}{u+v+w}$. Here $AD\cdot BD=CD^2=4\rho^2$, so
$$\rho^2=\frac{4\rho^2x}{37+x},$$
giving $x=\tfrac{37}3$. The perimeter is $2\left(37+\tfrac{37}3\right)=\tfrac{296}3$, and its ratio to $AB$ is $\tfrac83$. So $m+n=\boxed{11}$.

{{fig:tangent}}`
    },
    "p-rhombus": {
      kind: "practice",
      slug: "2023-aime-i-8",
      answer: "125",
      solution: String.raw`Lines $DA$ and $BC$ are parallel and both tangent to the incircle, so the distances from any point between them add to the diameter: $2r=9+16$ and $r=\tfrac{25}2$.

Put the center at the origin with $AB$ on $y=-\tfrac{25}2$. Then $P$ is $5$ above $AB$, so $P=(x,-\tfrac{15}2)$, and $x=\pm10$ because $P$ is on the incircle. With $\alpha=\angle BAD$, line $DA$ has outward unit normal $(-\sin\alpha,\cos\alpha)$, and the distance from $P$ to it is $\tfrac{25}2-(-x\sin\alpha-\tfrac{15}2\cos\alpha)=9$. With $x=-10$, $P$ is the point nearer $A$, and
$$20\sin\alpha-15\cos\alpha=7.$$
With $\sin^2\alpha+\cos^2\alpha=1$ this gives $625\sin^2\alpha-280\sin\alpha-176=0$, so $\sin\alpha=\tfrac45$ (the other root is negative). The value $x=10$ would need $-10\sin\alpha=\tfrac72+\tfrac{15}2\cos\alpha$, impossible for an acute $\alpha$ ({{ref:fig:rhombus}}).

The side is $\dfrac{2r}{\sin\alpha}=\dfrac{125}4$, so the perimeter is $\boxed{125}$.

{{fig:rhombus}}`
    },
    "p-diagonals": {
      kind: "practice",
      slug: "2021-aime-ii-12",
      answer: "47",
      solution: String.raw`Let the quadrilateral be $ABCD$ with $AB=5$, $BC=6$, $CD=9$, $DA=7$, and diagonals $p=AC$, $q=BD$. The area is $\tfrac12pq\sin\theta=30$, so $pq\sin\theta=60$.

For the cosine, expand with position vectors:
$$\begin{aligned}&DA^2+BC^2-AB^2-CD^2\\&\quad=2(C-A)\cdot(D-B),\end{aligned}$$
since the squared lengths of the four vertex vectors cancel. So $2pq\cos\theta=|49+36-25-81|=21$ for the acute angle $\theta$ ({{ref:fig:diagonals}}). Then
$$\tan\theta=\frac{60}{10.5}=\frac{40}7,$$
and $m+n=\boxed{47}$.

A convex quadrilateral with these sides and area $30$ exists, and in coordinates its diagonals meet at an angle with tangent $\tfrac{40}7$.

{{fig:diagonals}}`
    },
    "p-twin": {
      kind: "practice",
      slug: "2007-aime-i-9",
      answer: "737",
      solution: String.raw`Let $\rho$ be the common radius. The hypotenuse is $34$. The circle about $O_1$ touches $AB$ at $T_1$ and the extension of $CA$ beyond $A$; the tangent lengths from $A$ are equal, and the exterior angle at $A$ is $180^\circ-A$, so $AT_1=\rho\cot\dfrac{180^\circ-A}2=\rho\tan\tfrac A2$. Likewise $BT_2=\rho\tan\tfrac B2$. The centers are both at distance $\rho$ from line $AB$ on the same side, so $T_1T_2=O_1O_2=2\rho$ ({{ref:fig:twin}}). Then
$$34=\rho\left(\tan\tfrac A2+2+\tan\tfrac B2\right).$$
With $\tan\tfrac A2=\dfrac{1-\cos A}{\sin A}=\dfrac{34-30}{16}=\tfrac14$ and $\tan\tfrac B2=\dfrac{34-16}{30}=\tfrac35$, this is $34=\tfrac{57}{20}\rho$, so $\rho=\tfrac{680}{57}$. Since $680=2^3\cdot5\cdot17$ and $57=3\cdot19$, $p+q=\boxed{737}$.

{{fig:twin}}`
    },
    "p-kite": {
      kind: "practice",
      slug: "2003-aime-ii-11",
      answer: "578",
      solution: String.raw`$AB=25$ and $M$ is its midpoint. $D$ is on the perpendicular bisector of $AB$, at distance $\sqrt{15^2-12.5^2}=\tfrac52\sqrt{11}$ from $M$. Line $DM$ is perpendicular to $AB$, so the distance from $C$ to line $DM$ is the distance along $AB$ from $M$ to the foot $H$ of the altitude from $C$ ({{ref:fig:kite}}). With $AH=\tfrac{AC^2}{AB}=\tfrac{49}{25}$, $HM=\tfrac{25}2-\tfrac{49}{25}=\tfrac{527}{50}$. So
$$[CDM]=\tfrac12\cdot\tfrac52\sqrt{11}\cdot\tfrac{527}{50}=\frac{527\sqrt{11}}{40},$$
and $m+n+p=527+11+40=\boxed{578}$.

{{fig:kite}}`
    },
    "p-arbelos": {
      kind: "practice",
      slug: "2014-aime-ii-8",
      answer: "254",
      solution: String.raw`Put the center of $C$ at the origin and $A=(-2,0)$. Circle $D$ has radius $3r$ and center $(-2+3r,0)$. Circle $E$ has radius $r$ and touches $AB$, so its center is $(x,r)$ ({{ref:fig:arbelos}}). Internal tangency to $C$ gives $x^2+r^2=(2-r)^2$, so $x^2=4-4r$. External tangency to $D$ gives
$$(x+2-3r)^2+r^2=16r^2,$$
which, with $x^2=4-4r$, becomes $x(2-3r)=3r^2+8r-4$. Squaring and substituting again,
$$(4-4r)(2-3r)^2=(3r^2+8r-4)^2,$$
which simplifies to $r^2\left(9r^2+84r-44\right)=0$. So $r=\dfrac{-84+\sqrt{8640}}{18}=\dfrac{4\sqrt{15}-14}3$, and $x>0$ there, so the squaring added nothing. The radius of $D$ is $3r=\sqrt{240}-14$, and $m+n=\boxed{254}$.

{{fig:arbelos}}`
    },
    "p-fourcircles": {
      kind: "practice",
      slug: "2004-aime-ii-12",
      answer: "134",
      solution: String.raw`Put $A=(-3,0)$, $B=(3,0)$, $C=(2,\sqrt{24})$, $D=(-2,\sqrt{24})$, since the legs are $5$ and the overhang is $1$. By symmetry the small circle has center $(0,y)$ and radius $r$ ({{ref:fig:fourcircles}}). Tangency to the circles about $A$ and $C$ gives
$$\begin{aligned}9+y^2&=(3+r)^2,\\4+(\sqrt{24}-y)^2&=(2+r)^2.\end{aligned}$$
The first gives $y^2=r^2+6r$. Substituting this into the second gives $24+2r=2\sqrt{24}\,y$, so $y=\dfrac{12+r}{\sqrt{24}}$. Then $\dfrac{(12+r)^2}{24}=r^2+6r$, that is, $23r^2+120r-144=0$, and
$$r=\frac{-120+96\sqrt3}{46}=\frac{-60+48\sqrt3}{23}.$$
The center is inside the trapezoid, with $r<y<\sqrt{24}-r$. So $k+m+n+p=60+48+3+23=\boxed{134}$.

{{fig:fourcircles}}`
    },
    "p-revisit": {
      kind: "practice",
      problem: String.raw`In the configuration of {{ref:e-log}}, change the sides to $AB=196$ and $AC=252$, keeping every other condition. Find the greatest possible value of $BC$.`,
      answer: "224",
      solution: String.raw`The first choice and its powers are unchanged ({{ref:fig:log}}). The ratio is $BD:CD=196:252=7:9$, so $BD=7k$ and $CD=9k$. Then $AE=196-\dfrac{49k^2}{196}=196-\dfrac{k^2}4$ needs $k$ even, $k=2j$, and $AF=252-\dfrac{81\cdot4j^2}{252}=252-\dfrac{9j^2}7$ needs $7\mid j$. This decisive deduction now has two steps. With $j=7m$, $BC=16k=32j=224m$, $AE=196-49m^2$ and $AF=252-63m^2$. The final check $BC<448$ gives $m=1$, and $m=2$ is flat exactly as $m=5$ was before. So $BC=\boxed{224}$, with $AE=147$ and $AF=189$.`
    },
    "r-ahsme99": {
      kind: "practice",
      slug: "1999-ahsme-29",
      prompt: "Enter the letter of your choice.",
      answer: "C",
      solution: String.raw`For a regular tetrahedron the circumcenter and incenter coincide, and the circumradius is three times the inradius: $R=3r$, since the center divides each altitude in the ratio $3:1$. Along the line from the center through a face's center, the face is at distance $r$ and the circumsphere at distance $R=3r$. A sphere tangent to the face at its center and to the circumsphere fills the gap of length $2r$, so its radius is $r$ ({{ref:fig:ahsme99}}). The five small spheres, the inscribed one and four of radius $r$, have disjoint interiors, so the probability is
$$\frac{5r^3}{R^3}=\frac5{27}\approx0.185,$$
closest to $0.2$, choice $\boxed{\text{C}}$.

{{fig:ahsme99}}`
    },
    "r-aime26": {
      kind: "practice",
      slug: "2026-aime-i-3",
      answer: "79",
      solution: String.raw`A sphere of radius $42$ resting on the disk at $P$ has its center $42$ above $P$. It lies inside the hemisphere exactly when its center is within $200-42=158$ of the common center $O$, since the flat face of the hemisphere is the disk itself ({{ref:fig:aime26}}). So $OP^2+42^2\le158^2$, that is, $OP^2\le158^2-42^2=116\cdot200$. The region is a disk, and
$$\frac{[\mathcal T]}{\pi\cdot200^2}=\frac{23{,}200}{40{,}000}=\frac{29}{50},$$
so $p+q=\boxed{79}$.

{{fig:aime26}}`
    },
    "r-smt11": {
      kind: "practice",
      slug: "2011-smt-geometry-8",
      answer: "pi/6",
      solution: String.raw`Put $E$ at the origin with $B=(1,0,1)$, $D=(0,1,1)$, $G=(1,1,0)$. The plane $BDG$ is $x+y+z=2$. The inscribed sphere has center $\left(\tfrac12,\tfrac12,\tfrac12\right)$ and radius $\tfrac12$, and its center is at distance $\dfrac{|3/2-2|}{\sqrt3}=\dfrac1{2\sqrt3}$ from the plane. The circle has radius$^2$ $\tfrac14-\tfrac1{12}=\tfrac16$, and area $\boxed{\dfrac\pi6}$.

The midpoint of $BD$ is $\left(\tfrac12,\tfrac12,1\right)$, the center of the top face, where the sphere touches the cube. So the circle passes through the midpoints of the three sides of $BDG$: it is the incircle of an equilateral triangle of side $\sqrt2$, with radius $\tfrac{\sqrt2}{2\sqrt3}=\tfrac1{\sqrt6}$ ({{ref:fig:smt11}}).

{{fig:smt11}}`
    },
    "r-bmt25": {
      kind: "practice",
      slug: "2025-bmt-geometry-9",
      answer: "6400/319",
      solution: String.raw`Put $B=(0,0)$ and $C=(6,0)$. Then $A=\left(\tfrac94,\tfrac{5\sqrt7}4\right)$, $P=\left(\tfrac94,0\right)$ and $H=\left(\tfrac94,\tfrac{5\sqrt7}8\right)$. The midpoints $E=\left(\tfrac98,\tfrac{5\sqrt7}8\right)$ and $F=\left(\tfrac{33}8,\tfrac{5\sqrt7}8\right)$ are on the same horizontal line as $H$: the midline of the triangle passes through the midpoint of the altitude ({{ref:fig:bmt25}}).

__Centers.__ The center of circle $HEB$ is above the midpoint of $EH$, at $x=\tfrac{27}{16}$, and equidistant from $B$ and $H$; this gives $O_1=\left(\tfrac{27}{16},\tfrac{13}{80\sqrt7}\right)$. In the same way $O_2=\left(\tfrac{51}{16},-\tfrac{275}{80\sqrt7}\right)$.

__The second point.__ $HK$ is the common chord, so $K$ is the reflection of $H$ in line $O_1O_2$. That line has direction $\left(35,-12\sqrt7\right)$, and reflecting gives
$$K=\left(\tfrac{201}{1276},-\tfrac{315\sqrt7}{1276}\right).$$
Then $AK^2=\boxed{\dfrac{6400}{319}}$.

{{fig:bmt25}}`
    },
    "r-hmmt05": {
      kind: "practice",
      slug: "2005-hmmt-february-geometry-5",
      answer: "2/3",
      solution: String.raw`The big cube has its center at the sphere's center and the sphere has radius $\sqrt3$. The small cube of side $s$ sits on the top face $z=1$, centered on it by symmetry, so its top corners are $\left(\pm\tfrac s2,\pm\tfrac s2,1+s\right)$ and lie on the sphere ({{ref:fig:hmmt05}}):
$$\frac{s^2}4+\frac{s^2}4+(1+s)^2=3.$$
So $3s^2+4s-4=0$ and $s=\boxed{\dfrac23}$.

{{fig:hmmt05}}`
    },
    "r-aime15": {
      kind: "practice",
      slug: "2015-aime-ii-7",
      answer: "161",
      solution: String.raw`Heron's formula gives the area $\sqrt{27\cdot15\cdot10\cdot2}=90$, so the altitude from $A$ is $h=\tfrac{180}{25}=\tfrac{36}5$. The side $PQ$ is parallel to $BC$; at height $y$ above $BC$, similar triangles give $\dfrac w{25}=\dfrac{h-y}h$, so the rectangle's height is $y=h\left(1-\dfrac w{25}\right)$ ({{ref:fig:aime15}}). Its area is
$$wy=hw-\frac h{25}w^2,$$
so $\beta=\dfrac h{25}=\dfrac{36}{125}$ and $m+n=\boxed{161}$.

{{fig:aime15}}`
    },
    "r-cmimc18": {
      kind: "practice",
      slug: "2018-cmimc-geometry-5",
      answer: "sqrt(3)/3",
      solution: String.raw`Let $T_0=(0,0,h)$ with $h>0$, and $X$ in the plane $z=0$. The four areas are
$$\begin{aligned}[T_1T_2T_3]&=\tfrac12,&[T_2T_3T_0]&=\tfrac h2,\\ [T_3T_0T_1]&=\tfrac12\sqrt{2h^2+1},&[T_0T_1T_2]&=\tfrac h2.\end{aligned}$$
The conditions for $i=1$ and $i=3$ involve the equal areas $\tfrac h2$, so $XT_1=XT_3$ and $X$ is on the perpendicular bisector of $T_1T_3$: $X=(a,a,0)$ ({{ref:fig:cmimc18}}).

__Two equations.__ With $u=h^2$, the conditions for $i=0$ and $i=1$, and for $i=1$ and $i=2$, are
$$\begin{aligned}2a^2+u&=u\left(2a^2-2a+1\right),\\u\left(2a^2-2a+1\right)&=2a^2(2u+1).\end{aligned}$$
The first gives $a\left(a-ua+u\right)=0$. The root $a=0$ makes the second read $u=0$, which is excluded since $T_0\ne T_2$. So $a=\dfrac u{u-1}$, and substituting into the second leaves $u(u+1)(3u-1)=0$, so $u=\tfrac13$ and $a=-\tfrac12$.

__The four products agree.__ At $X=\left(-\tfrac12,-\tfrac12,0\right)$ with $h=\tfrac1{\sqrt3}$: $XT_0\cdot\tfrac12=\tfrac12\sqrt{\tfrac56}$, $XT_1\cdot\tfrac h2=XT_3\cdot\tfrac h2=\tfrac h2\sqrt{\tfrac52}=\tfrac12\sqrt{\tfrac56}$, and $XT_2\cdot\tfrac12\sqrt{2h^2+1}=\tfrac12\sqrt{\tfrac12\cdot\tfrac53}=\tfrac12\sqrt{\tfrac56}$. All four agree. The answer is $\boxed{\dfrac{\sqrt3}3}$.

{{fig:cmimc18}}`
    },
    "r-smt18": {
      kind: "practice",
      slug: "2018-smt-geometry-10",
      answer: "8sqrt(6)/9",
      hints: [String.raw`$CDIE$ is a kite with two right angles. What is its inradius, and what is the power of $C$ with respect to $\omega$?`],
      solution: String.raw`__The kite.__ $s=21$ and the area is $84$, so $r=4$ and $CD=CE=s-c=8$. $CDIE$ has right angles at $D$ and $E$, so $CI=\sqrt{64+16}=4\sqrt5$, and its inradius is its area over its semiperimeter: $\rho=\tfrac{32}{12}=\tfrac83$. The center $W$ of $\omega$ is on $CI$ with $CW=\dfrac\rho{\sin\angle DCI}=\tfrac83\sqrt5$, since $\sin\angle DCI=\tfrac4{4\sqrt5}$.

__The point $Q$.__ Measure along $CI$ from $C$. $Q=(x,y)$ satisfies $(x-4\sqrt5)^2+y^2=16$ and $\left(x-\tfrac83\sqrt5\right)^2+y^2=\tfrac{64}9$. Subtracting, $x=\tfrac83\sqrt5=CW$: $Q$ is directly beside $W$, with $WQ\perp CI$ ({{ref:fig:smt18}}). So
$$CQ^2=\tfrac{320}9+\tfrac{64}9=\tfrac{384}9,\qquad CQ=\tfrac{8\sqrt6}3.$$

__The power of $C$.__ The tangent length from $C$ to $\omega$ is $\rho\cot\angle DCI=\tfrac83\cdot2=\tfrac{16}3$, since $\cot\angle DCI=\tfrac{CD}{DI}=2$. So $CP\cdot CQ=\tfrac{256}9$ and $CP=\tfrac{16\sqrt6}9$. Then $PQ=CQ-CP=\boxed{\dfrac{8\sqrt6}9}$. Both intersection points of $\Gamma$ and $\omega$, mirror images in $CI$, give this length.

{{fig:smt18}}`
    },
    "r-aime22": {
      kind: "practice",
      slug: "2022-aime-i-8",
      answer: "378",
      solution: String.raw`__One circle.__ The center $K_A$ of $\omega_A$ is on line $AO$. If it is at distance $t$ from $O$ on the far side from $A$, then $AK_A=18+t$, and the distance to the sides, at $30^\circ$ from $AO$, is $\rho=\tfrac12(18+t)$. Internal tangency to $\omega$ gives $t+\rho=18$, so $t=6$ and $\rho=12$.

__Two circles.__ The three centers form an equilateral triangle with circumradius $6$ about $O$, so $K_AK_B=6\sqrt3$. The common chord of $\omega_A$ and $\omega_B$ is on the perpendicular bisector of $K_AK_B$, a line through $O$ and $C$. The midpoint of $K_AK_B$ is $3$ from $O$ toward $C$, and the half-chord is $\sqrt{144-27}=3\sqrt{13}$ ({{ref:fig:aime22}}). So the two intersection points are at signed distances $3+3\sqrt{13}$ and $3-3\sqrt{13}$ from $O$ toward $C$. The first is near $C$; the second is $3\sqrt{13}-3$ from $O$ on the other side.

__The small triangle.__ Its three vertices are each $3\sqrt{13}-3$ from $O$, $120^\circ$ apart, so its side is
$$\sqrt3\left(3\sqrt{13}-3\right)=\sqrt{351}-\sqrt{27},$$
and $a+b=\boxed{378}$.

{{fig:aime22}}`
    },
    "r-aime25": {
      kind: "practice",
      slug: "2025-aime-ii-5",
      answer: "336",
      solution: String.raw`The circle through $D$, $E$, $F$ is the nine-point circle, so its second points on the sides are the feet of the altitudes: $G$ on $BC$, $H$ on $CA$, $J$ on $AB$. The medial triangle $DEF$ has the angles of $ABC$: $\angle EDF=84^\circ$, $\angle DEF=60^\circ$, $\angle DFE=36^\circ$.

__Arc $DE$.__ It is twice the inscribed angle at $F$: $72^\circ$.

__Arc $GD$.__ $FG=FB$, as the median to the hypotenuse of the right triangle $AGB$, so $\angle FGB=60^\circ$ and $\angle FGD=120^\circ$; and $FD\parallel AC$ gives $\angle FDG=36^\circ$. So $\angle GFD=24^\circ$ and arc $GD=48^\circ$ ({{ref:fig:aime25}}). Then arc $FD$, not containing $E$, is $2\cdot60^\circ=120^\circ$, so arc $FG=120^\circ-48^\circ=72^\circ$.

__Arc $HJ$.__ In the same way arc $EH=2(84^\circ-36^\circ)=96^\circ$ and arc $JF=2(84^\circ-60^\circ)=48^\circ$, while arc $EF$, not containing $D$, is $2\cdot84^\circ=168^\circ$. So arc $HJ=168^\circ-96^\circ-48^\circ=24^\circ$.

The six arcs $48$, $72$, $96$, $24$, $48$, $72$ add to $360$. The answer is $72+2\cdot24+3\cdot72=\boxed{336}$.

{{fig:aime25}}`
    },
    "r-aime03": {
      kind: "practice",
      slug: "2003-aime-i-10",
      answer: "83",
      solution: String.raw`The base angles are $37^\circ$, so $\angle MAB=30^\circ$ and $\angle MCB=83^\circ$. Let $x=\angle MBC$, so $\angle MBA=37^\circ-x$. Trigonometric Ceva (G3.5.3) for the cevians through $M$ gives
$$\frac{\sin30^\circ}{\sin7^\circ}\cdot\frac{\sin23^\circ}{\sin83^\circ}\cdot\frac{\sin x}{\sin(37^\circ-x)}=1.$$
Since $\sin7^\circ\sin83^\circ=\sin7^\circ\cos7^\circ=\tfrac12\sin14^\circ$ and $\sin30^\circ=\tfrac12$, this says
$$\frac{\sin x}{\sin(37^\circ-x)}=\frac{\sin14^\circ}{\sin23^\circ}.$$
The left side increases with $x$ on $(0^\circ,37^\circ)$, so $x=14^\circ$ is the only solution ({{ref:fig:aime03}}). Then $\angle CMB=180^\circ-83^\circ-14^\circ=\boxed{83}$ degrees.

$\angle CMB=\angle MCB=83^\circ$, so $BM=BC$: the point $M$ is where the circle about $B$ through $C$ meets the line from $A$ at $7^\circ$ to $AC$, which a coordinate model confirms.

{{fig:aime03}}`
    },
    "r-aime01": {
      kind: "practice",
      slug: "2001-aime-ii-13",
      answer: "69",
      hints: [String.raw`Two equal angles at the ends of $AD$: what triangle appears if $AB$ and $DC$ are extended to meet?`],
      solution: String.raw`Extend $AB$ beyond $B$ and $DC$ beyond $C$ to meet at $E$. Since $\angle EAD=\angle EDA$, triangle $EAD$ is isosceles with $EA=ED$ ({{ref:fig:aime01}}).

__Similar triangles.__ $\angle EBD=180^\circ-\angle ABD$ and $\angle ECB=180^\circ-\angle BCD$, and these are equal because $\angle ABD=\angle BCD$. Triangles $EBD$ and $ECB$ also share the angle at $E$, so they are similar, with $B\leftrightarrow C$ and $D\leftrightarrow B$:
$$\frac{EB}{EC}=\frac{ED}{EB}=\frac{BD}{CB}=\frac{10}6=\frac53.$$

__Lengths.__ With $EB=x$, $ED=EA=x+8$, so $\tfrac{x+8}x=\tfrac53$ and $x=12$. Then $ED=20$ and $EC=\tfrac35\cdot12=\tfrac{36}5$, so
$$CD=ED-EC=20-\tfrac{36}5=\tfrac{64}5,$$
and $m+n=\boxed{69}$.

__The discarded case.__ A numerical search for $C$ on the circle of radius $6$ about $B$ also finds a solution with $CD=4$, but there $C$ lies on segment $BD$ and $ABCD$ is not a quadrilateral.

{{fig:aime01}}`
    },
    "r-aime13": {
      kind: "practice",
      slug: "2013-aime-i-12",
      answer: "21",
      solution: String.raw`At $Q$ the hexagon's angles are $120^\circ$, so triangle $QBC$ has angles $60^\circ$ at $Q$, $B$ and $C$, and $QB=QC=1$. Put $Q$ at the origin with $QP$ along the positive $x$-axis. Then $B=(1,0)$, $A=(2,0)$, $C=\left(\tfrac12,\tfrac{\sqrt3}2\right)$, $D=\left(1,\sqrt3\right)$, and the center is the midpoint of $AD$, $\left(\tfrac32,\tfrac{\sqrt3}2\right)$. So $E=(2,\sqrt3)$ and $F=\left(\tfrac52,\tfrac{\sqrt3}2\right)$ ({{ref:fig:aime13}}).

__Which vertex.__ The line $RP$ makes $105^\circ$ with the positive $x$-axis. Through $F$ it meets the $x$-axis at $x=\tfrac52+\tfrac{\sqrt3}2\tan15^\circ=1+\sqrt3$, and $E$ is then inside the triangle. Through $E$ it would meet the axis at $2\sqrt3-1<\tfrac52$, leaving $F$ outside. So $F$ is on $RP$ and $QP=1+\sqrt3$.

__The area.__ $QR=QP\cdot\dfrac{\sin75^\circ}{\sin45^\circ}=(1+\sqrt3)\cdot\dfrac{1+\sqrt3}2=2+\sqrt3$, so
$$[PQR]=\tfrac12(1+\sqrt3)(2+\sqrt3)\sin60^\circ=\frac{9+5\sqrt3}4.$$
So $a+b+c+d=9+5+3+4=\boxed{21}$.

{{fig:aime13}}`
    },
    "r-aime08": {
      kind: "practice",
      slug: "2008-aime-i-10",
      answer: "32",
      hints: [String.raw`The diagonal bounds $AD$ from one side and the two distances from $E$ bound it from the other. What if the bounds meet?`],
      solution: String.raw`Let $AD=L$ and the legs be $\ell$. With $A=(0,0)$ and $D=(L,0)$, $C=\left(L-\tfrac\ell2,\tfrac{\sqrt3}2\ell\right)$, so
$$AC^2=L^2-L\ell+\ell^2=2100.$$

__Two bounds.__ As a function of $\ell$, $L^2-L\ell+\ell^2$ is least at $\ell=\tfrac L2$, where it is $\tfrac34L^2$. So $\tfrac34L^2\le2100$ and $L\le20\sqrt7$. On the other hand $AD\ge ED-EA=20\sqrt7$ by the triangle inequality. So $L=20\sqrt7$, the leg is $\ell=10\sqrt7$, and equality in the triangle inequality puts $E$ on line $AD$, beyond $A$, at $x=-10\sqrt7$ ({{ref:fig:aime08}}).

__The distance.__ $F$ is the foot from $C$, at $x=L-\tfrac\ell2=15\sqrt7$. So $EF=25\sqrt7$ and $m+n=\boxed{32}$.

The shorter base is $BC=L-\ell=10\sqrt7>0$, so the trapezoid exists.

{{fig:aime08}}`
    },
    "h-bmt14": {
      kind: "practice",
      slug: "2014-bmt-geometry-4",
      answer: "9+2sqrt(6)+4sqrt(3)",
      hints: [String.raw`With the spheres listed in order along the axis, how close can two consecutive centers be along it, given how far each center can be from the axis?`],
      solution: String.raw`__A bound for two spheres.__ A sphere of radius $r_i$ inside the cylinder has its center within $6-r_i$ of the axis: $3$, $2$, $1$ for radii $3$, $4$, $5$. Two spheres of radii $r_i$, $r_j$ whose centers are $d$ apart across the axis direction need an axial gap of at least $\sqrt{(r_i+r_j)^2-d^2}$, and $d\le(6-r_i)+(6-r_j)$.

__A bound for the order.__ Number the spheres by the axial order of their centers, first, middle, last. The length is at least
$$r_{\text{first}}+g_1+g_2+r_{\text{last}},$$
where $g_1$, $g_2$ are the bounds for the two consecutive pairs. With $3$ in the middle the gaps are $\sqrt{7^2-5^2}=2\sqrt6$ and $\sqrt{8^2-4^2}=4\sqrt3$, and the bound is $4+2\sqrt6+4\sqrt3+5\approx20.83$. With $4$ in the middle it is $3+\sqrt{24}+\sqrt{72}+5\approx21.38$, and with $5$ in the middle $3+\sqrt{48}+\sqrt{72}+4\approx22.41$.

__The witness.__ Put the spheres of radii $4$ and $5$ against the wall on one side and the sphere of radius $3$ against the wall on the opposite side, in the order $4$, $3$, $5$, with consecutive spheres touching ({{ref:fig:bmt14}}). The pairs $(4,3)$ and $(3,5)$ meet their bounds. The spheres of radii $4$ and $5$ are $1$ apart across the axis and $2\sqrt6+4\sqrt3\approx11.83$ apart along it, more than the $\sqrt{80}\approx8.94$ they need. So
$$l=\boxed{9+2\sqrt6+4\sqrt3}.$$
A numerical search over all placements and orders finds nothing shorter.

{{fig:bmt14}}`
    },
    "h-hmmt17": {
      kind: "practice",
      slug: "2017-hmmt-february-geometry-7",
      answer: "sqrt(170)",
      hints: [String.raw`Which map centered at $P$ takes $\omega$ to $\Gamma$, and what does it do to the tangent line $AB$ at $Q$?`],
      solution: String.raw`__Where $R$ is.__ The homothety at $P$ with ratio $\tfrac{17}7$ takes $\omega$ to $\Gamma$ and $Q$ to $R$. It takes the tangent $AB$ at $Q$ to the tangent to $\Gamma$ at $R$, parallel to $AB$. So $R$ is the midpoint of arc $AB$ not containing $P$, and it is on the perpendicular bisector of $AB$ ({{ref:fig:hmmt17}}).

__Lengths.__ Let $AQ=3t$, $QB=t$, and $M$ the midpoint of $AB$, so $AM=2t$ and $QM=t$. Let $h=RM$. The homothety gives $PQ=\tfrac7{17}PR$ and $QR=\tfrac{10}{17}PR$, so $PQ=\tfrac7{10}QR$. The power of $Q$ in $\Gamma$ gives
$$\tfrac7{10}QR^2=PQ\cdot QR=AQ\cdot QB=3t^2,$$
so $QR^2=\tfrac{30}7t^2$ and $h^2=QR^2-QM^2=\tfrac{23}7t^2$. The chord through $R$ perpendicular to $AB$ is a diameter, so $h(34-h)=AM^2=4t^2=\tfrac{28}{23}h^2$. Then $34=\tfrac{51}{23}h$, $h=\tfrac{46}3$, and $t^2=\tfrac{644}9$.

__The circumradius.__ $AR^2=4t^2+h^2=\tfrac{51}7t^2$, and $[AQR]=\tfrac12\cdot3t\cdot h$. So
$$\begin{aligned}\frac{AQ\cdot QR\cdot AR}{4[AQR]}&=\frac{\sqrt{1{,}530}}7\cdot\frac{t^2}{2h}\\&=\frac{\sqrt{1{,}530}}{46}\,h=\boxed{\sqrt{170}}.\end{aligned}$$

{{fig:hmmt17}}`
    },
    "h-bmt24": {
      kind: "practice",
      slug: "2024-bmt-geometry-10",
      answer: "343sqrt(2)/16",
      hints: [String.raw`For the incircle, what are the polars of $A$ and of $P$, and so whose pole is $Q$?`, String.raw`The circle $AEF$ has diameter $AI$. What does that make the angle $ARI$?`],
      solution: String.raw`__Polars.__ With respect to the incircle (center $I$, radius $r$), $EF$ is the polar of $A$. $P$ is on $EF$, so $A$ is on the polar of $P$; $P$ is on the tangent $BC$ at $D$, so $D$ is on it too. Hence $AD$ is the polar of $P$ (G3.6.3), and $Q=EF\cap AD$, on the polars of both $A$ and $P$, is the pole of line $AP$. So $IQ\perp AP$, and the foot $R_0$ of that perpendicular satisfies $IQ\cdot IR_0=r^2$.

__The point $R$.__ $\angle AEI=\angle AFI=90^\circ$, so the circle $AEF$ has diameter $AI$, and $R$ on it satisfies $\angle ARI=90^\circ$. So $R=R_0$, on ray $IQ$ beyond $Q$ ({{ref:fig:bmt24}}).

__The radius.__ The power of $Q$ in the incircle is $QE\cdot QF=12=r^2-IQ^2$. Also $r^2=IQ\cdot IR=IQ(IQ+8)$. Subtracting, $8\,IQ=12$, so $IQ=\tfrac32$ and $r^2=\tfrac{57}4$.

__The area.__ Let $M$ be the midpoint of $EF$, so $QM=\tfrac12$ and $IM^2=IQ^2-QM^2=2$. $A$ is the pole of $EF$, so $AI\cdot IM=r^2$ and $AI=\dfrac{57}{4\sqrt2}$. Then
$$AM=AI-IM=\frac{57-8}{4\sqrt2}=\frac{49}{4\sqrt2},$$
and $[AEF]=\tfrac12\cdot7\cdot\dfrac{49}{4\sqrt2}=\boxed{\dfrac{343\sqrt2}{16}}$.

A numerical search over triangle shapes finds the ratios $QF:QE=4:3$ and $QR:QE=8:3$ only at shapes that give this area.

{{fig:bmt24}}`
    },
    "h-conic": {
      kind: "practice",
      slug: "2020-cmimc-geometry-8",
      answer: "(2+sqrt(13))/9",
      hints: [String.raw`Where do the tangents at two points symmetric in the major axis meet, in terms of their common $x$-coordinate?`],
      solution: String.raw`__Coordinates.__ Take $d=2$, so the ellipse is $\dfrac{x^2}1+\dfrac{y^2}{b^2}=1$ with foci $F_1=(-c,0)$, $F_2=(c,0)$, $b^2=1-c^2$, and eccentricity $e=c$. The parabola has vertex $F_1$ and focus $F_2$, at distance $2c$, so its directrix is $x=-3c$ and its equation is $y^2=8c(x+c)$ ({{ref:fig:conic}}).

__The tangents.__ $X$ and $Y$ are $(x_0,\pm y_0)$. The chord $XY$ is the line $x=x_0$, the polar of the point where the two tangents meet (G3.6.3), and the polar of $(p,0)$ for this ellipse is $px=1$. So the tangents meet at $\left(\tfrac1{x_0},0\right)$, and this is on the directrix when $x_0=-\tfrac1{3c}$.

__The equation.__ $X$ is on both curves: $y_0^2=8c\left(c-\tfrac1{3c}\right)=8c^2-\tfrac83$ and $x_0^2+\dfrac{y_0^2}{1-c^2}=1$. Clearing denominators,
$$81c^4-34c^2+1=0,$$
so $c^2=\dfrac{17\pm4\sqrt{13}}{81}$ and $c=\dfrac{\sqrt{13}\pm2}9$.

__The discarded root.__ $y_0^2>0$ needs $c^2>\tfrac13$. The root $\tfrac{\sqrt{13}-2}9$ has $c^2\approx0.032$, so there the curves do not meet at that $x_0$. So $e=\boxed{\dfrac{2+\sqrt{13}}9}$.

{{fig:conic}}`
    },
    "h-hmmt11": {
      kind: "practice",
      slug: "2011-hmmt-february-algebra-and-geometry-14",
      answer: "2sqrt(3)",
      hints: [String.raw`$C$ is the midpoint of an arc $BD$. What is $CI$, and so what is $AC$?`],
      solution: String.raw`__The arc midpoint.__ $BC=CD$, so $C$ is the midpoint of arc $BD$ not containing $A$, and $AC$ bisects $\angle BAD$. By the [[incenter-excenter-lemma]], $CI=CB=2$, and $A$, $I$, $C$ are collinear with $I$ between, so $AC=AI+IC=4$ ({{ref:fig:hmmt11}}).

__Ptolemy.__ $AC\cdot BD=AB\cdot CD+AD\cdot BC=2(AB+AD)$, so $BD=\tfrac12(AB+AD)$. With circumradius $R$ and $A=\angle BAD$, the chord $BC$ subtends $\tfrac A2$ at $A$, so $2=2R\sin\tfrac A2$, and
$$BD=2R\sin A=4\cos\frac A2.$$

__The bound.__ $AC=4$ is a chord, so $4\le2R$, and $\sin\tfrac A2=\tfrac1R\le\tfrac12$. So $A\le60^\circ$ and $BD\ge4\cos30^\circ=\boxed{2\sqrt3}$.

__The witness.__ Equality needs $R=2$ and $AC$ a diameter: $ABD$ is equilateral with side $2\sqrt3$, $AI=\tfrac{2\sqrt3}{\sqrt3}=2$, and the arc midpoint $C$ has $CB=2$.

The same problem is Combinatorics and Geometry Problem 13 of the same contest.

{{fig:hmmt11}}`
    },
    "h-hmmt23": {
      kind: "practice",
      slug: "2023-hmmt-february-geometry-8",
      answer: "sqrt(111)",
      hints: [String.raw`Which point is the midpoint of both $BC$ and $DE$, and which map centered there takes $D$ to $C$ and $E$ to $B$?`],
      solution: String.raw`__A homothety.__ Let $M$ be the midpoint of $BC$, also the midpoint of $DE$, with $MD=ME=\tfrac a6$ and $MB=MC=\tfrac a2$. The homothety about $M$ with ratio $-3$ takes $D$ to $C$, $E$ to $B$, and $A$ to the point $A'$ with $MA'=3MA$ on the other side of $BC$ ({{ref:fig:hmmt23}}). It keeps angles, so $\angle BA'C=\angle DAE=180^\circ-\angle BAC$.

__A circle.__ $A$ and $A'$ are on opposite sides of $BC$ and their angles over $BC$ add to $180^\circ$, so $A$, $B$, $A'$, $C$ are concyclic. The power of $M$ gives $MA\cdot MA'=MB\cdot MC$:
$$3MA^2=\frac{a^2}4.$$

__The median.__ $4MA^2=2\cdot49+2\cdot25-a^2=148-a^2$, so $3(148-a^2)=a^2$ and $a^2=111$. Then $BC=\boxed{\sqrt{111}}$, and $\angle BAC>90^\circ$ since $111>25+49$.

{{fig:hmmt23}}`
    },
    "h-hmmt25": {
      kind: "practice",
      slug: "2025-hmmt-february-geometry-10",
      answer: "sqrt(95/24)",
      hints: [String.raw`Opposite sides of the hexagon lie in opposite faces. How do their lengths change when the plane moves parallel to itself, and what are they when it passes through the center?`, String.raw`If $d_x$ is the distance from the center to the plane measured along the $x$-axis, how do $d_x$, $d_y$, $d_z$ give the distance to the plane?`],
      solution: String.raw`__The section.__ Let the box be $|x|\le a$, $|y|\le b$, $|z|\le c$, and the plane $n\cdot X=D$ with $n=(n_x,n_y,n_z)$ a unit vector with positive entries, so $D$ is the distance from the center. A hexagonal section visits the faces in the order $x,y,z,-x,-y,-z$, so opposite sides of the hexagon lie in opposite faces. The given sides in order are $45,66,63,55,54,77$, so the opposite pairs are $(45,55)$, $(66,54)$ and $(63,77)$ ({{ref:fig:hmmt25}}).

__One pair.__ In the face $x=a$ the plane is the line $n_yy+n_zz=D-n_xa$, which cuts off a corner of the face rectangle. That side has length
$$\frac{\sqrt{n_y^2+n_z^2}}{n_yn_z}\left(n_yb+n_zc-n_xa+D\right).$$
In the face $x=-a$ the opposite corner is cut off, with $-D$ in place of $+D$. So the two sides have the average $\tfrac{\sqrt{n_y^2+n_z^2}}{n_yn_z}(n_yb+n_zc-n_xa)$ and the half-difference
$$\delta_x=\frac{\sqrt{n_y^2+n_z^2}}{n_yn_z}\,D.$$
At $D=0$ the section is centrally symmetric and the half-difference is $0$, as it must be.

__The distances along the axes.__ Write $d_x=\tfrac D{n_x}$, the distance from the center to the plane along the $x$-axis, and likewise $d_y$, $d_z$. Then $\delta_x^2=d_y^2+d_z^2$, and similarly for $\delta_y$, $\delta_z$. The half-differences are $5$, $6$ and $7$, so
$$d_y^2+d_z^2=25,\quad d_z^2+d_x^2=36,\quad d_x^2+d_y^2=49,$$
giving $d_x^2=30$, $d_y^2=19$, $d_z^2=6$. Since $n_x^2+n_y^2+n_z^2=1$,
$$\frac1{D^2}=\frac1{d_x^2}+\frac1{d_y^2}+\frac1{d_z^2}=\frac{19+30+95}{570}=\frac{24}{95}.$$
So $D=\boxed{\sqrt{\dfrac{95}{24}}}$, about $1.99$.

__A box with this section.__ The box with half-edges $a=\sqrt{3{,}000}$, $b=\sqrt{1{,}900}$, $c=\sqrt{600}$ and a plane at this distance has the six sides $45,66,63,55,54,77$ in order.

{{fig:hmmt25}}`
    }
  },
  review: { title: "Review Problems", items: ["r-ahsme99", "r-aime26", "r-smt11", "r-bmt25", "r-hmmt05", "r-aime15", "r-cmimc18", "r-smt18", "r-aime22", "r-aime25", "r-aime03", "r-aime01", "r-aime13", "r-aime08"] },
  challenge: { title: "Challenge Problems", items: ["h-bmt14", "h-hmmt17", "h-conic", "h-hmmt11", "h-hmmt23", "h-bmt24", "h-hmmt25"] },
  marks: { hard: ["p-chords", "p-pyramid", "p-square", "p-pent", "p-quad", "r-aime03", "h-bmt14", "h-bmt24", "h-hmmt23"], veryHard: ["h-hmmt25"] }
};
