# Geometry III · stress tests for CR-11

> **A finished plan, kept as a record (2026-12-25).** Approved on 2026-12-17; Geometry III is written and live since 2026-12-23.

[Audit](G3-AUDIT.md) · [Proposed architecture](G3-ARCHITECTURE.md) · [Reproducible checks](../../tools/old/check-g3-architecture.py)

**What was tested.** Twenty-four archive questions across seven competition series, plus constructed failure cases. The first pass used twelve problems. The second added two transfer tests and checked the revised dependencies. A third pass checked the spatial benchmark against the stored solution. Five further problems tested the expanded design. Four more from the second review test attainment, inversion, reconstruction and global optimality. The sample deliberately includes questions that collapse to G2, a question where the prescribed answer form determines orientation, and a maximum that needs a construction. These are author-side diagnostics, with no new placements or edits to contest keys. The results concern the sufficiency of planned solution routes. They cannot establish how a student will perform after reading unwritten lessons.

**Result.** All twenty-four results agree with the stored keys. For PUMaC 2023 the side lengths permit reflections, but the required form of the distance excludes both reflected cases. Contest labels below identify sources. They do not define the syllabus.

## First pass · can the proposed methods actually finish the problem?

### 1. Can students choose the orientation and attain the bound?

**2021 HMMT February Geometry 7 · G3.1 and G3.4.** With $O$ at the origin, $OA=30$, $OB=OC=r$ and a right isosceles triangle at $B$, write $A=B+J(C-B)$ for a quarter turn $J$. Then $30\le(\sqrt2+1)r$. Equality requires $(I-J)B$ and $JC$ to point together. For the positive quarter turn choose the direction of $B$ as zero and $C$ at $-135^\circ$. Rotation of the whole picture aligns the resulting $A$ with the prescribed point. Thus the minimum floor is $12$. **Judgment test.** This works with G2 vectors. What distinguishes the task is finding and realizing the right directions. It cannot certify a new spiral-similarity theorem.

### 2. Does the student know when to add a second circle?

**2016 CMIMC Geometry 7 · G3.2.** The two right angles put both points on the circle with diameter $BC=a$. Their line passes through the incenter, so the common chord is an incircle diameter. The incircle contact is $17/2$ from the midpoint of $BC$. Two right triangles give $a^2-17^2=8r^2$. Heron gives $4r^2=(a^2-17^2)(177-a)/(177+a)$. The strict triangle inequality permits cancellation and yields $a=59$. Conversely the incircle diameter perpendicular to the line of centers gives the two required points. **Keep** this inverse construction from the held manuscript. A different test must assess the new signed pedal identity.

### 3. Can a common tangent replace two unknown angles?

**2021 CMIMC Geometry Division 1, problem 5 · G3.3.** Use the common contact as the origin and the small centers $(-3,0),(4,0)$. The enclosing center $O$ has distances $6,5$ to them, hence abscissa $9/7$. The intersection of the tangents at the two enclosing contacts has equal powers to all three circles. It lies on $x=0$, also the contact tangent of the smaller two. The required chord therefore has length $2\sqrt{81-(9/7)^2}=72\sqrt3/7$. **Keep.** Locating the line eliminates the need to compute the tangent intersection at all.

### 4. Is the upper bound sharp?

**2016 HMMT February Geometry 5 · G3.3 and synthesis.** Among 36 radical axes, each triple of circles consumes three distinct pairs of axes, producing at most one intersection for those pairs. Parallel triples produce none. Each consumed pair identifies its triple uniquely, so the bound is $\binom{36}2-2\binom93=462$. For an explicit witness use centers $(u,u^2)$ and squared radii $10^{10}+u$ for $u=2^j$, $0\le j\le8$. Exact arithmetic checks every pair intersects twice and all 630 axis pairs have finite intersections. There are 378 single pair hits and 84 locations each hit by three pairs.

**Second pass · a proof without enumeration.** The nine centers above give distinct connecting slopes $2^i+2^j$ by binary expansion, so no two axes are parallel. Start with equal radii $10^5$ and allow each radius to vary strictly between $10^5$ and $10^5+1$. All center distances are greater than 1 and less than $2\cdot 10^5$, so every pair still cuts twice. Choose distinct radii in this interval. Any three axes whose index pairs do not form a triangle have an index appearing exactly once. Otherwise six index occurrences would cover at most three indices, forcing a triangle. Vary just that one radius. The other two axes stay fixed while the third moves parallel to itself, so at most one value produces concurrence. Avoid it by a sufficiently small change that keeps all radii distinct and preserves every nonconcurrence secured earlier. This is possible because each previous intersection has a strictly positive distance from its third line and the intersections move continuously. Repeat for the finite list. Only forced triples remain, so the bound is attained. **Revise.** Include the reason small changes preserve earlier exclusions. The exact enumeration checks this proof independently.

### 5. Which condition determines the orientation?

**2023 PUMaC [Geometry A6](https://pumac.princeton.edu/s/Geometry_A_2023.pdf) and [B8](https://pumac.princeton.edu/s/Geometry_B_2023.pdf) · G3.4 with an algebraic check, reserved for later transfer.** Reflect the entire picture if needed to put $B'$ at a positive turn of $75^\circ$ from $B$. Take $A=0$, $B=(14,0)$ and let $L$ turn by $75^\circ$ and scale by $\sqrt6/2$. The four possibilities are $C=(32,\pm24)$ and $C'=L(32,\pm24)$ with independent signs and $B'=LB$.

For matching signs, $BB'$ and $CC'$ have the directions of $(L-I)B$ and $(L-I)C$. Thus the directed angle at their intersection $D$ equals the angle between $AB$ and $AC$ modulo a half turn. This puts $A$ on both circumcircles. Their centers are $O$ and $LO$. Heron's formula gives area $168$ and hence $AO=25$. Therefore $OO'=25(1+\sqrt3)/2$, giving **55**.

For opposite signs, intersect the lines to get $D$, then solve the two perpendicular-bisector equations for each center. The two values of $OO'^2$ are

$$574-\frac{551\sqrt3}{2},\qquad 54574+\frac{59449\sqrt3}{2}.$$

Both satisfy the geometric data. But the problem also requires $OO'=(a+b\sqrt c)/d$ with positive integers and squarefree $c$. Squaring and comparing the irrational parts forces $c=3$. Multiplying the square by its conjugate must therefore give $((a^2-3b^2)/d^2)^2$, a rational square. The two products are $407101/4$ and $1310735101/4$. Neither numerator is a square. This eliminates both reflections.

**Audit correction.** The first check stopped at a second geometric distance. The [existing diagnostic review](../../tools/data/diagnostic-reviews.json) and [worked solutions](../../js/data/problems/solutions/2020.js) already cover the answer restriction in both divisions. The independent checker now verifies all four placements and both keys. Keep the original wording and grading. If used as a transfer task, require the radical argument or establish the algebra first. A direct similarity cannot be assumed from the lengths alone.

### 6. Can a hard problem still be a prerequisite problem?

**2017 HMMT February Geometry 5 · G3.5.** At the diagonal crossing all four angles have the same sine. Each side of the tangential quadrilateral is its corresponding circumradius times the same factor. Equal tangent lengths give equality of opposite side sums, so the fourth radius is $31+12-24=19$. **Downgrade to recall or strategic selection.** A G2 graduate can already do this. Require an additional problem with changing scales or signed exterior data.

### 7. Is it safe to assume a symmetric intersection?

**2025 AIME I 9 · G3.6.** If $(x',y')$ is the inverse rotation of $(x,y)$, the two parabola equations give $x^2+y^2=4+y+y^2=4+y'+y'^2$. Hence $(y-y')(y+y'+1)=0$. The second factor is a genuine branch. In quadrant IV it would imply $\sqrt3 x=3y+2$, so $-2/3<y<0$ and $0<x<2/\sqrt3$, inconsistent with $y=x^2-4$. The first factor gives $y=-\sqrt3 x$ and $y=(3-\sqrt{57})/2$, hence **62**. Direct substitution gives the same two quadratic factors. **Revise.** Require explicit elimination of the unwanted branch even when the symmetry happens to give the desired point.

### 8. Can a less conventional origin beat a unit circle?

**2023 AIME II 12 · G3.8.** Put the midpoint at zero, $B=-7,C=7,A=a=-2+12i$. Power gives $p=-49a/148$ and write $q=ta$, $0\le t\le1$. The turns from $BP$ to $BQ$ and from $CP$ to $CQ$ have opposite senses since $B,C$ are on opposite sides of $PQ$. Equal ordinary angles require $(q^2-49)/(p^2-49)$ positive real. Since $a^2$ is nonreal, reality forces $t^2=(49/148)^2$. The allowed root gives $q=-p$ and quotient one, so the angle condition holds. Thus $AQ=99/\sqrt{148}$ and the key is **247**. **Revise.** Choosing the chord midpoint turns two products into differences of squares without normalizing the circumcircle. The checker independently uses real dot and cross products.

### 9. Can students identify an indirect similarity?

**2025 CHMMC Individual 11 · G3.4 to G3.8.** Normalize $A=0,C=1,B=ib$ and put $\beta=\angle ACB,\ \theta=\angle PAC,\ \phi=\angle ACP$. Then $\theta+\phi=\beta$. The altitude foot is $d$ with $|d|=\sin\beta$ and $\arg d=\pi/2-\beta$. Check the sides of the ordered bases $AC,DA,DC$ containing $P,Q,R$. Both copies reverse orientation. The maps sending $(0,1)$ to $(d,0)$ and $(d,1)$ give $q=d-d\bar p$ and $r=d+(1-d)\bar p$, so $r-q=\bar p$. The equilateral condition gives $p=q+\eta\bar p$ with $\eta=e^{\pm i\pi/3}$. Subtracting two equal-length vectors shows that the direction of $q=p-\eta\bar p$ modulo $\pi$ is $\pi/2+\arg(\eta)/2$. From $d$ and $1-\bar p$ the direction is also $\pi/2-\beta+\phi=\pi/2-\theta$. Thus $\theta=30^\circ$ and the minus sign is required.

Now $|q|=\sin\beta\,|1-p|=\sin\theta=1/2$ and $|q|=\sqrt3|p|$. The sine law gives $\sin(\beta-30^\circ)/\sin\beta=1/(2\sqrt3)$, hence $b=\sqrt3/2$. The checker constructs the points and verifies all three interiors. **Revise.** Add the conjugated displacement rule and its geometric side test before such a problem. A chapter that taught only direct similarity would miss this decision.

### 10. Can the student come back from inversion?

**2018 MMATHS Individual 12 · G3.9.** Unit inversion at the tangency point sends the two fixed circles with centers $(1,0),(1/2,0)$ to $x=1/2,1$. The initial moving circle has center $(3/2,0)$ and radius $1/2$. Its image has center $(3/4,0)$ and radius $1/4$. Consecutive image centers are half a unit apart. Distinctness forbids stepping back, so the ordinates are $n/2$ up to a simultaneous sign. Inverting the circle, rather than just its center, gives $r_n=1/(n^2+2)$ and $r_{100}=1/10002$. All 101 returned circles and consecutive contacts were checked. **Revise.** Test what fails if repetitions are allowed.

### 11. Is a symmetric packing forced?

**2006 HMMT February Geometry 9 · G3.11.** The unit regular tetrahedron has inradius $\sqrt6/12$. Offsetting each face inward by $r$ leaves a similar tetrahedron of side $1-2\sqrt6 r$. Each center touches three original faces, hence is a vertex of the reduced tetrahedron. Four distinct centers exhaust the four vertices. Equating its side to $2r$ yields $(\sqrt6-1)/10$. The side is positive, so all four centers satisfy the fourth constraint as well. **Revise.** Derive the feasible center region before assuming the packing pattern.

### 12. Does a spatial minimum really use the earlier mathematics?

**2017 AIME II 15 · G3.10–12.** Opposite equal edges give sign-pattern coordinates $(\pm u,\pm v,\pm w)$ with an even number of negative signs. Solving for the squared components gives $2,194,482$, all positive. The constructed solid matches all six lengths. Its vertices sum to zero and each has radius $\sqrt{678}$. Project each vector from an arbitrary point to a vertex onto that vertex's outward radial unit vector. The variable terms cancel, so the sum is at least $4\sqrt{678}$, attained at the origin. The key is **682**. **Revise.** This calls for a projection argument available from G2.13.2 plus G3 reconstruction and the balancing criterion of G3.10.2. Do not make the optional G3.1.6 proof a hidden prerequisite.

## Second pass · two additional transfers

**13. 2014 SMT Geometry 5 · G3.5 · 150.** Each circumcircle has radius $AD$ since its chord $AD$ is seen at $30^\circ$. Let $\alpha=\angle BAD$ with $0<\alpha<30^\circ$. Construct $X$ on ray $AC$ with $\angle AXD=150^\circ$. This triangle exists because $\angle DAX=30^\circ-\alpha$, leaving $\angle ADX=\alpha$. As $B,X$ lie on opposite sides of $AD$ and see it under supplementary angles, this is the required second intersection. Thus $AX=2AD\sin\alpha=BD$ and likewise $AY=CD$. Both are on the segments since $AX,AY<AD$ while $AB,AC>AD$ by the sine law. The other two angles at $D$ are $150^\circ-\alpha$ and $120^\circ+\alpha$, so $\angle BDC=90^\circ$. Hence $2AX\cdot AY=20^2-10^2$.

**Retest finding.** A common radius is only the first reduction. The student still has to select the correct chord and resolve its order. The added signed-network task is necessary alongside this problem. A numerical witness in the script independently checks both second chords.

**14. 2013 SMT Geometry 9 · G3.2, G3.11 and G3.12 · $\sqrt{35}/72$.** The midpoints of the opposite edges of lengths 4 and 7 lie on a common perpendicular of length $h=\sqrt{25-2^2-(7/2)^2}=\sqrt{35}/2$. The four other edges of length 5 force the two edge directions to be perpendicular to one another and to this segment by taking differences of squared lengths. Measure height from the length-4 edge. The opposite face incenter has weights $7,5,5$. Equalizing the two weights on the length-4 edge places the first intersection at height $10h/24$. The second uses $4,5,5$ and has height $8h/18$. The difference is $h/36$. Both lie inside the segment.

**Retest finding.** A face calculation is necessary but insufficient. The method also needs the common perpendicular and a check that both cevians hit it. The revised spatial chapter owns that step. This is a better synthesis diagnostic than four independent face calculations.

## Final check · does the spatial benchmark test reconstruction?

**15. 2023 AIME I 13 · G3.11.8 · 125.** The squared diagonals give $|u+v|^2+|u-v|^2=52=4|u|^2$ for equal-length edges. Thus each diagonal entry of the Gram matrix is 13 and each off-diagonal entry is $\pm5/2$. Reversing one edge changes two signs. By making the first two dot products positive we see that the sign of the product of all three distinguishes the two classes. The leading two-by-two minor is $169-25/4>0$ and the full determinants are $3969/2$ and $1922$, both positive. Both solids exist. The ratio of volumes is $63/62$, giving **125**.

**Editorial finding.** The archive solution in [2020.js](../../js/data/problems/solutions/2020.js) for this ID writes $2|u|^2=52$ before giving the correct squared length 13. The coefficient should be 4. The key is correct. *Corrected on 2026-12-25;* the problem is worked in G3.11.

## Failure cases used in the re-audit

| Tempting inference | Countercheck | Required response in the revised design |
|---|---|---|
| A signed pedal formula can be read as an ordinary area everywhere. | A determinant calculation with $B=(0,0), C=(1,0), A=(u,v)$ and free $P$ confirms the signed factor $(R^2-OP^2)/(4R^2)$. A point outside changes the sign. | G3.2.3 fixes the foot order. G3.2.5 restores both signs in the inverse question. |
| A common radical axis contains actual intersections. | $x^2+y^2-2tx+1=0$, $t=2,3,5$, gives the same axis $x=0$ but $y^2+1$ never vanishes there. | G3.3.7 requires a disjoint family after the parallel axes in G3.3.2. |
| A rotation and stretch always have a unique fixed center. | When the displacement multiplier is one, a common nonzero translation has no fixed point. Zero translation fixes everything. | G3.4.3 tests both cases and checks the second correspondence with a different multiplier. |
| Positive unit product always means finite concurrence. | From $(0,0),(1,0),(0,1)$ take cevians parallel to $(1,2)$. The signed ratios are $2,-3/2,-1/3$. | G3.5.3 distinguishes parallel lines before asserting a finite point. |
| Exactly one admissible member must have a repeated root. | In $y=2tx-t^2$, $0\le t\le1$, the point $(0,-1/4)$ allows only $1/2$ despite two simple roots. | G3.6.5 and G3.6.8 count parameter values after restrictions, then identify distinct geometric members. |
| Every unit-circle calculation can replace $\bar z$ by $1/z$. | Reflection in the chord from $1$ to $i$ fixes those points and is an involution on an off-circle test point. The input point need not have unit modulus. | G3.8.2 limits the substitution to known unit points. |
| Four legal faces guarantee a solid. | A base of side 2 with all three remaining edges $11/10$ gives height squared $121/100-4/3=-37/300$. | G3.11.2 checks a positive base and the full determinant before accepting any volume. |

**Synthesis check for G3.12.** Take the ordered triangles $((0,1),(0,0),(1,0))$ and $((1,2),(1,0),(3,0))$. For each triangle multiply the signed pedal-area ratio by $4R^2$. Direct projection and determinants give $S_1=x+y-x^2-y^2$ and $S_2=4x+2y-x^2-y^2-3$. Signed equality gives the radical axis $3x+y=3$. Unsigned equality also admits $S_1+S_2=0$, a circle. The point $(1,3/2)$ is on that circle and off the axis. A solution that finds only the line fails the changed problem even with the correct signed identity.

## Testing the expanded plan

Three examples from the independent proposal and two further archive problems probe specific design choices. The previous fifteen checks remain in place. These are mathematical benchmarks only. No exercise slots are reserved.

**16. 2024 HMMT February Geometry 7 · G3.2.6.** In the acute triangle the two feet on the sides through $A$ give a smaller similar triangle of scale $\cos A$ with its sides interchanged. Thus $AQ/AD=20/24=\cos A$, so $\sin A=\sqrt{11}/6$. The orthic perimeter is the sum of $a\cos A,b\cos B,c\cos C$. Using $a=2R\sin A$ cyclically and $\sum\sin 2A=4\sin A\sin B\sin C$ gives $2[ABC]/R$. Here $[ABC]=180$ and $R=45/\sqrt{11}$, giving **$8\sqrt{11}$**. In coordinates with $B=(0,0),C=(15,0),A=(x,24)$ the angle condition gives $x(15-x)=576-1800/\sqrt{11}$, strictly between 0 and $225/4$. Both placements are acute and mirror each other. The checker verifies all three projected lengths before summing. **Implication.** An excellent derivation from G2 facts. Test transfer by changing the location of one foot and asking which signs fail.

**17. 2017 PUMaC Geometry A7 · G3.6.4.** Write $L=AB$ and let $x,y$ be distances from $A$ along $AB$ to the intersections with $PC,PD$ respectively. A ratio of triangle areas followed by the sine law gives $x/(L-x)=(AC/BC)(AP/PB)$. The other ratio has $AD/BD$ in place of $AC/BC$. On dividing, the moving factor cancels. By Ptolemy the quotient is $35/(35+6L)$. Substitute $x=3$, $y=L-4$ to get $L=317/35$ after rejecting zero. For the second point the two division ratios increase together, so the new $y$ must be $L-2$. The other choice $L-6$ moves the first projection the wrong way. Recovering $x$ gives a displacement of $106/47$, hence **153**. Every interior point on the base determines a unique second intersection of the ray from $D$ through it with the circle, on the opposite arc. **Implication.** Develop a usable projection invariant from signed ratios. A general theory of projective maps is unnecessary.

**18. 2017 HMMT February Geometry 3 · G3.10.3–4.** Once existence is established by the farthest-site half-planes in G3.10.3, a minimum enclosing disk has either two diametrically opposite contacts or three contacts whose triangle contains the center. Otherwise move its center toward the closest point of the convex hull of contacts. Every contact distance decreases for a small step, and the finitely many other points have positive slack. Among three supporting contacts the largest circular gap lies between $120^\circ$ and $180^\circ$, so a chord is at least $\sqrt3 R$. The upper bound is the diameter. An equilateral triangle and an antipodal pair attain the respective bounds **$(\sqrt3,2)$**. Add distinct points strictly inside the triangle or along the open diameter until there are 2017. Neither extreme changes. **Implication.** This requires the support argument before the angular estimate. The checker verifies the witnesses. The existence and reduction arguments belong in the lesson.

**19. 2024 SMT Geometry 9 · G3.11.6.** Normalize the hexagon circumradius to one. The twelve midpoints of the lateral edges form a regular dodecagon of circumradius $\cos 15^\circ$. Its area is $M=3\cos^2 15^\circ$ and either base has area $B=3\sqrt3/2$. The prismatoid rule gives the ratio $(2B+4M)/(6B)=\mathbf{(6+2\sqrt3)/9}$. The checker independently cones the twelve side triangles and both bases to the center. **Implication.** Require a derivation by tetrahedra. The changed case of an intermediate vertex level tests whether a single quadratic law still applies.

**20. 2013 PUMaC Geometry A8 · G3.11.1 and G3.12.** Use the three chords as perpendicular axes at their intersection. If the center is $(u,v,w)$ and $t=R^2-u^2-v^2-w^2>0$, then the squared half-chords are $t+u^2,t+v^2,t+w^2$. Hence $t\le25/4$ and $R^2=110/4-2t\ge15$. The center $(0,\sqrt{11}/2,\sqrt{24}/2)$ attains **15** for $R^2$ with the intersection strictly interior. **Implication.** G2 coordinates suffice. Use this for independent choice and feasibility, then require a separate nonorthogonal reconstruction to assess the Gram method.

**Changed conditions.** For G3.7 the fourth vertex of a unit square has weights $(-1,1,1)$ in the right triangle at the origin. Its finite isogonal image fails because the image weights sum to zero. For G3.9 the circle centered at $(5/4,0)$ of radius $3/4$ is invariant under unit inversion but $(2,0)$ moves to $(1/2,0)$. For G3.10 clip $[0,6]\times[0,4]$ by $x+y\ge b$. At $b=6-2\sqrt2$ the last radius-two center is $(4,2)$. Raise $b$ by one. The upper and right supports give $x+y\le10-2r$, while the cut gives $x+y\ge b+\sqrt2 r$. Thus $r\le(10-b)/(2+\sqrt2)$, attained at $(6-r,4-r)$. This tests a genuine change of active constraints.

## Four checks from the second independent review

The review supplied seventeen worked diagnostics. The following four were selected for different mathematical reasons and recomputed against the [stored statements](../../js/data/problems/statements/2024.js) and keys. The supplied answers were visible. These are checks of reasoning and coverage, not a blind test or seventeen additional solved items.

**21. 2024 AIME I 9 · G3.6.7 and G3.10.9.** Let $t$ be the squared slope of $BD$. A vertical diagonal is impossible. Both its line and the perpendicular must cut the hyperbola, so $5/6<t<6/5$. Conversely any such pair gives a rhombus by taking opposite intersections on the two lines. Then
$$BD^2-480=480\frac{6t-5}{6-5t}>0.$$
Let $t$ decrease to $5/6$. The other diagonal escapes to infinity. Thus **480** is the sharp strict lower bound, never a minimum. G2 coordinates suffice. Ask for the inverse construction before counting this as evidence of strategic judgment.

**22. 2024 AIME I 10 · G3.2.7 and G3.9.5.** Invert about the tangent intersection $D$ with radius $DB=DC$. Power exchanges $A,P$ and fixes $B,C$, so $PB/PC=AB/AC=1/2$. The tangent intersection is beyond the minor arc $BC$ on its perpendicular bisector. Since $A$ is on the major arc, the segment $AD$ crosses $BC$ between its endpoints (the rays $DB,DC$ bound the disk as seen from $D$). Thus $BPC$ supplements $BAC$. With $PB=x$, the cosine law gives $81=(5+4\cdot11/25)x^2$, so $x=45/13$. Ptolemy gives $9AP=5(2x)+10x$, hence $AP=100/13$ and **113**. The checker intersects tangents in coordinates instead. Similar triangles with the tangents can also give the ratio. Require a second problem with a transverse pole to assess inversion itself.

**23. 2024 AIME I 14 · G3.11.3.** The squared edges $41,80,89$ in opposite equal pairs yield $4(v^2+w^2),4(u^2+w^2),4(u^2+v^2)$ respectively. Take $(u,v,w)=(4,5/2,2)$ and the four sign patterns with an even number of minus signs. These give a tetrahedron of volume $160/3$ and face areas $6\sqrt{21}$. The origin is the average of the four vertices, hence interior. Half-turns exchange the faces while fixing it, so $r=3V/S=20\sqrt{21}/63$ and the answer is **104**. The coordinate model requires positive squares. Test a failure separately.

**24. 2024 AIME I 15 · G3.10.8 and G3.11.7.** A space diagonal gives a necessary sphere diameter and the centered sphere of that diameter contains the box. For positive lengths with $xy+yz+zx=27$ and $xyz=23$, maximize their sum $s$ since the squared diagonal is $s^2-54$. The lengths are roots of
$$t^3-st^2+27t-23=(t-2)^2(t-23/4)-(s-39/4)t^2.$$
A repeated-root search suggests $2,2,23/4$. If $s>39/4$, the right side is negative for every $0<t\le23/4$. All three roots would exceed $23/4$, contradicting their product. The displayed dimensions attain the bound. Hence $r^2=657/64$ and the answer is **721**. Distinguish the search for an equality pattern from the global proof. Extra restrictions can remove the proposed witness.

**Additional constructed checks.** The script checks the loss of a bisector constraint, linked-circle incidence, both external-contact radii and the effect of a strip, two orderings of the same five edges, transverse inversion, two rotating enclosures, the impossible Gram matrix and spatial witnesses from the [pilot bank](G3-PILOTS.md). These are separate from the archive count.

**Stopping criterion.** The identified route gaps now have explicit homes and corresponding failure checks. A review can proceed on the structure. The evidence does not establish practice quality in chapters with no exercises yet. Check unseen transfer again after each chapter is written. Review the finite perturbation proof for accessibility before placing the maximum problem. Keep the computational certificate in the author checks.

Run `python3 tools/old/check-g3-architecture.py` from the repository root. It checks all 81 section rows and dependency order, verifies the exact calculations or witnesses indicated above, and compares the 24 results with repository keys. It does not read official papers, prove every step of a human argument, or measure student independence.
