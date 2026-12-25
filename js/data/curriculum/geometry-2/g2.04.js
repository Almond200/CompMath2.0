// New curriculum, Geometry II, Chapter G2.4: Cyclic Quadrilaterals II (geometry-2/G2.4).
// Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/G2.4.md (batch plan:
// curriculum/batches/B1-circles.md). Markup as in g2.02.js; proof problems have `proof: true`.
// Every number is checked by tools/curriculum/verify/g2_04.py; figures by figures/g2_04.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["geometry-2/G2.4"] = {
  title: "Cyclic Quadrilaterals II",
  opening: {
    body: String.raw`Chapter G2.3 gave six tests for four points to lie on a circle. Knowing the tests is not the hard part. In a real problem nobody says which four points to try, or which test will work, and a single figure can hide several circles at once. This chapter is about choosing.

{{item:open-choose}}

It also adds the tools the tests were missing. A tangent line carries angle information into a circle exactly as a chord does, through the tangent–chord angle (Section G2.4.2). Perpendicular chords split the circle into arcs with a fixed sum (Section G2.4.3). And the crossing-product test (G2.3) extends to lines that meet outside the circle and to tangents (Section G2.4.4), so that lengths, not just angles, can prove a circle exists. Section G2.4.5 puts everything together.

### What you need

- The tests for concyclic points: equidistance, a common segment seen at right angles, equal angles, opposite angles, the exterior angle, crossing products (Section G2.3.3).
- Inscribed angles; the angle between two chords crossing inside a circle is half the sum of the arcs they cut off (G1.7.5).
- A radius is perpendicular to the tangent at its endpoint; tangents from one point have equal lengths (G1.7.2, G1.7.6).
- Power of a point and the signed product (Chapter G2.2).`
  },
  sections: {
    "G2.4.1": {
      body: String.raw`Each test of Section G2.3.3 answers a different kind of information:

| What the figure gives | The test it suggests |
| A point at equal distances, or a central angle | Equidistance: the points are on a circle around that point |
| Two right angles on one segment | Common segment: a circle with that segment as diameter |
| Two equal angles looking at one segment | Equal angles, from the same side |
| Angles at opposite corners | Opposite angles adding to $180^\circ$ |
| Lengths along two lines through a point | Crossing products (Section G2.4.4 for points outside) |

The table is a starting point, not a recipe. The useful habit is to ask, before computing anything: which four points would make my target easy if they were concyclic, and which test could prove it from what is given?

{{item:c-hidden}}

{{item:ex-columbus10}}

A hidden center is the least obvious of the tests, because the circle's center is a point of the figure that does not look like a center. A central angle that is twice an inscribed angle is the signal.

### Practice

{{item:p-umd12}}

{{item:p-ahsme98}}

{{item:p-ahsme83}}

{{item:pp-equilateral}}`
    },
    "G2.4.2": {
      body: String.raw`Take a chord $AB$ and a point $C$ on the circle, and watch the inscribed angle $\angle ACB$ as $C$ slides along its arc toward $A$. The angle does not change: it is always half the arc $AB$ on the other side. But the chord $CA$ turns as $C$ moves, and when $C$ reaches $A$ the line $CA$ becomes the tangent at $A$. So in the limit the inscribed angle becomes the angle between the tangent at $A$ and the chord $AB$, and it should still be half the arc.

{{item:c-limit}}

{{fig:tangent-chord}}

:::theorem thm-tc | Tangent–chord angle | tangent–chord theorem
Let $t$ be the tangent at $A$ to a circle, $AB$ a chord, $C$ a point of the circle not on the chord, and $X$ a point of $t$ on the other side of line $AB$ from $C$. Then
$$\angle XAB=\angle ACB,$$
and both are half the arc $AB$ that does not contain $C$ (the arc inside $\angle XAB$).
:::

A limit is a reason to believe, not a proof.

__Proof.__ Let $O$ be the center ({{ref:fig:tangent-chord}}), and first let the arc $AB$ inside $\angle XAB$ be the minor arc, so that $O$ is on the other side of $AB$. Triangle $OAB$ is isosceles, so $\angle OAB=90^\circ-\tfrac12\angle AOB$. The radius $OA$ is perpendicular to $t$ (G1.7.2), so $\angle XAB=90^\circ-\angle OAB=\tfrac12\angle AOB$, half the arc. If instead the arc inside $\angle XAB$ is the major arc, then $\angle XAB$ is the supplement of the angle on the other side of $A$, which by the first case is half the minor arc; $180^\circ$ minus half the minor arc is half the major arc. (A diameter gives $90^\circ$ on both sides.) The inscribed angle $\angle ACB$ is half the same arc (G1.7.4). $\square$

:::theorem thm-tc-converse | Tangent test | tangent test
Let $A$, $B$, $C$ be points of a circle, $\ell$ a line through $A$, and $X$ a point of $\ell$ on the other side of line $AB$ from $C$. If $\angle XAB=\angle ACB$, then $\ell$ is tangent to the circle at $A$.
:::

__Proof.__ The tangent $t$ at $A$ has a point $X'$ on the same side of $AB$ as $X$, and $\angle X'AB=\angle ACB$ by the {{ref:thm-tc}}. Two rays from $A$ on the same side of line $AB$ making the same angle with ray $AB$ coincide, so $\ell=t$. $\square$

{{item:ex-vertex}}

{{item:c-tc}}

{{item:ex-mbmt22}}

### Practice

{{item:p-calgary24}}

{{item:p-amc11}}

{{item:p-ahsme90}}

{{item:pp-tangent-parallel}}`
    },
    "G2.4.3": {
      body: String.raw`Two chords that cross at right angles are common in contest figures, because they appear whenever a quadrilateral has perpendicular diagonals. They constrain the arcs.

Two chords crossing inside a circle make an angle equal to half the sum of the two arcs they cut off (G1.7.5): if chords $AC$ and $BD$ cross at $P$, then $\angle APB=\tfrac12(\overset{\frown}{AB}+\overset{\frown}{CD})$, because $\angle APB$ is an exterior angle of triangle $PBC$, equal to $\angle PBC+\angle PCB$, two inscribed angles on the arcs $CD$ and $AB$. When the chords are perpendicular, that angle is $90^\circ$.

{{item:c-arcs}}

The $70^\circ$ played no part in the sum: perpendicular chords always cut off two opposite arcs that add to $180^\circ$. Because equal arcs have equal chords, the arcs also fix lengths.

:::theorem thm-perp | Perpendicular chords | perpendicular-chord theorem
If chords $AC$ and $BD$ of a circle of radius $R$ cross at right angles, with $A$, $B$, $C$, $D$ in this order on the circle, then $\overset{\frown}{AB}+\overset{\frown}{CD}=180^\circ=\overset{\frown}{BC}+\overset{\frown}{DA}$, and
$$AB^2+CD^2=BC^2+DA^2=4R^2.$$
:::

__Proof.__ The arcs: $90^\circ=\angle APB=\tfrac12(\overset{\frown}{AB}+\overset{\frown}{CD})$, and the four arcs add to $360^\circ$. The lengths: let $A'$ be the point diametrically opposite $A$ ({{ref:fig:perpendicular-chords}}). The arc $A'B$ is $180^\circ-\overset{\frown}{AB}=\overset{\frown}{CD}$, and equal arcs have equal chords, so $A'B=CD$. Triangle $ABA'$ has a right angle at $B$ (an angle in a semicircle), so $AB^2+CD^2=AB^2+A'B^2=AA'^2=4R^2$. The same argument works for $BC$ and $DA$. $\square$

{{fig:perpendicular-chords}}

{{item:ex-perp}}

### Practice

{{item:p-ahsme57}}

{{item:pp-arcs}}

{{item:pp-radius}}`
    },
    "G2.4.4": {
      body: String.raw`Section G2.3.3 proved that crossing segments with equal products have concyclic endpoints. Chapter G2.2 found the same equal products for two secants from an outside point, and for a tangent and a secant. Each has a converse, and each converse is a test that uses lengths instead of angles.

:::theorem thm-outside | Secant-product test | secant-product test
Let lines $AB$ and $CD$ meet at a point $P$ outside both segments, with $A$ between $P$ and $B$ and $C$ between $P$ and $D$. If $PA\cdot PB=PC\cdot PD$, then $A$, $B$, $C$, $D$ are concyclic.
:::

{{fig:secant-tests}}

__Proof.__ The equation says $\dfrac{PA}{PD}=\dfrac{PC}{PB}$, and triangles $PAC$ and $PDB$ share the angle at $P$ ({{ref:fig:secant-tests}}, left), so they are similar (SAS), and $\angle PAC=\angle PDB$. The angle $\angle PAC$ is the exterior angle of quadrilateral $ABDC$ at $A$, and $\angle PDB=\angle CDB$ is its interior angle at the opposite vertex $D$. By the exterior-angle test (Section G2.3.3), the quadrilateral is cyclic. $\square$

:::theorem thm-tangent-test | Tangent-length test | tangent-length test
Let $P$ be a point on line $AB$ outside the segment, with $A$ between $P$ and $B$, and let $T$ be a point not on the line with $PT^2=PA\cdot PB$. Then $PT$ is tangent at $T$ to the circle through $A$, $B$, $T$.
:::

__Proof.__ The equation says $\dfrac{PT}{PA}=\dfrac{PB}{PT}$, and triangles $PTA$ and $PBT$ share the angle at $P$ ({{ref:fig:secant-tests}}, right), so they are similar and $\angle PTA=\angle PBT=\angle ABT$. That is the angle between line $PT$ and chord $TA$. Since $A$ lies between $P$ and $B$, the points $P$ and $B$ are on opposite sides of line $TA$, so $\angle ABT$ is the inscribed angle on $TA$ from the other side, and $PT$ is tangent by the {{ref:thm-tc-converse}}. $\square$

Read in the other direction, the same triangles prove the tangent–secant theorem of Chapter G2.2: if $PT$ is tangent at $T$, the {{ref:thm-tc}} gives $\angle PTA=\angle TBA=\angle PBT$, so triangles $PTA$ and $PBT$ are similar and $PT^2=PA\cdot PB$.

### One statement with signs

With the signed product of Section G2.2.5, the inside and outside cases become one: if lines $AB$ and $CD$ meet at $P$ and $\overrightarrow{PA}\cdot\overrightarrow{PB}=\overrightarrow{PC}\cdot\overrightarrow{PD}\ne0$, then $A$, $B$, $C$, $D$ are concyclic. The signs matter: equal ordinary lengths with one point inside and one outside the circle prove nothing, because the products then have opposite signs.

{{item:c-signs}}

{{item:ex-tangent-test}}

{{item:c-tangent-len}}

### Practice

{{item:pp-converse}}

{{item:pp-midpoint}}

{{item:pp-tangent-test}}`
    },
    "G2.4.5": {
      body: String.raw`The last section puts the tools together. Comprehensive problems rarely announce which circle matters. A reliable way in is to work backward: write the target as an angle or a length, ask which similar triangles or which power would give it, and then ask which circle would supply that.

{{item:ex-hmmt12}}

{{item:c-which}}

In that example the circle $\omega_2$ supplied a power (a length relation) and the circle $\omega_1$ supplied a tangent–chord angle (an angle relation); neither alone was enough. That division of labor is typical.

### Practice

{{item:pp-two-tangents}}

{{item:pp-ratio}}

{{item:p-gmy24}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

Choosing a test is a matter of reading what the figure gives: a central angle suggests a hidden center, right angles a diameter, equal angles the equal-angle test, lengths along lines a product test. The tangent–chord angle carries angles through tangents, and its converse proves tangency ({{ref:thm-tc}}, {{ref:thm-tc-converse}}). Perpendicular chords cut off arcs adding to $180^\circ$ and satisfy $AB^2+CD^2=4R^2$ ({{ref:thm-perp}}). Equal products prove concyclicity for lines meeting outside the circle and prove tangency for a tangent length ({{ref:thm-outside}}, {{ref:thm-tangent-test}}).

### Signals to look for

- A tangent line and a chord from its point of contact: the tangent–chord angle.
- A length squared equal to a product of lengths on one line: a tangent, by the tangent-length test.
- Perpendicular diagonals or chords: arcs adding to $180^\circ$, or the radius from $AB^2+CD^2$.
- Two circles through the same two points: their common chord, and the powers along it.

### Where this goes next

Chapter G2.5 replaces many of these angle chases with single equations among lengths: Ptolemy's theorem for cyclic quadrilaterals and Stewart's theorem for cevians.

### Reference cards

- [[tangent-chord-angle]] The angle between a tangent and a chord equals the inscribed angle on the other side.
- [[cyclic-perpendicular-diagonals]] Arcs and lengths when two chords meet at a right angle.
- [[concyclicity-tests]] Choosing the test that shows four points are concyclic.
- [[power-of-a-point]] Equal products of lengths as a test for concyclic points.`
  },
  items: {
    "open-choose": {
      kind: "checkpoint",
      q: String.raw`In a figure, $\angle ABD=\angle ACD=90^\circ$. Which four points does that make concyclic?`,
      choices: [String.raw`$A$, $B$, $C$, $D$, on the circle with diameter $AD$`, String.raw`$A$, $B$, $C$, $D$, on the circle with diameter $BC$`, String.raw`None: right angles at different vertices give no circle`, String.raw`$B$, $C$ and the midpoint of $AD$ only`],
      answer: "A",
      solution: String.raw`Both right angles stand on the segment $AD$: $B$ and $C$ see $AD$ at right angles, so both lie on the circle with diameter $AD$ (the common-segment test, Section G2.3.3) ({{ref:fig:open-choose}}).

{{fig:open-choose}}`
    },
    "c-hidden": {
      kind: "checkpoint",
      q: String.raw`Points $A$, $B$, $C$, $D$ satisfy $DA=DB=DC$, and $\angle ADB=80^\circ$. Point $C$ is on the same side of line $AB$ as $D$. Find $\angle ACB$ in degrees.`,
      answer: "40",
      solution: String.raw`$A$, $B$, $C$ lie on the circle with center $D$ ({{ref:fig:c-hidden}}). The central angle on arc $AB$ is $80^\circ$, and $C$ is on the other arc (the side of the center), so $\angle ACB=40^\circ$.

{{fig:c-hidden}}`
    },
    "ex-columbus10": {
      kind: "example", slug: "2010-columbus-state-tournament-48",
      title: "A center hiding in the figure",
      solution: String.raw`__What signals the method.__ $DA=DB$ and $\angle ADB=2\angle ACB$: the angle at $D$ is exactly what a central angle would be if $C$ were on the circle with center $D$ through $A$ and $B$. If it is, then $E$ is a point inside that circle, and $AE\cdot EC$ is its power.

__Proving the circle.__ Let $\omega$ be the circle with center $D$ and radius $147$. Every point $C'$ of $\omega$ on the same side of $AB$ as $D$ sees $AB$ under half the central angle, $\tfrac12\angle ADB=\angle ACB$. The point $C$ is on that side (segment $AC$ crosses segment $BD$) and sees $AB$ under the same angle, so by the equal-angle test (Section G2.3.3) it lies on the circle through $A$, $B$, $C'$, which is $\omega$.

__The power.__ $E$ lies on $BD$ at distance $140$ from the center $D$, inside $\omega$, and $A$, $C$ are the two ends of a chord through $E$. By power of a point, $AE\cdot EC=147^2-140^2=(147-140)(147+140)=7\cdot287=2009$, choice (B).`
    },
    "p-ahsme83": {
      hints: [
        String.raw`The two $10^\circ$ angles look at the same segment. Which four points does that put on a circle?`
      ],
      kind: "practice", slug: "1983-ahsme-30",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`__The test.__ $A$ and $B$ see segment $CP$ under the same angle, $10^\circ$, from the same side, so $A$, $B$, $P$, $C$ are concyclic (the equal-angle test).

__The angles.__ Arc $MA=40^\circ$ gives the central angle $\angle MCA=40^\circ$, so $\angle ACP=140^\circ$. In the cyclic quadrilateral $ABPC$ the angles at $C$ and $B$ are opposite, so $\angle ABP=40^\circ$, and $\angle ABC=\angle ABP-\angle CBP=30^\circ$. Triangle $ACB$ is isosceles ($CA=CB$ are radii), so $\angle ACB=180^\circ-2\cdot30^\circ=120^\circ$: arc $AB=120^\circ$. Then arc $BN=180^\circ-40^\circ-120^\circ=20^\circ$, choice (C).`
    },
    "p-ahsme98": {
      hints: [
        String.raw`Where would the lines $BA$ and $CD$ meet, and what triangles would that make?`
      ],
      kind: "practice", slug: "1998-ahsme-26",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`The right angles at $B$ and $D$ make $AC$ a diameter of a circle through all four points, so $AC$ is the hypotenuse of right triangle $ABC$; we need $BC$ ({{ref:fig:p-ahsme98}}). Extend $BA$ beyond $A$ and $CD$ beyond $D$ to meet at $E$. In triangle $ADE$ the angle at $D$ is $90^\circ$ and $\angle DAE=180^\circ-120^\circ=60^\circ$, so it is a $30$–$60$–$90$ triangle with $AE=2\cdot AD=92$. Then $BE=92+13=105$, and in right triangle $EBC$ the angle at $E$ is $30^\circ$, so $BC=\dfrac{105}{\sqrt3}=35\sqrt3$. Finally $AC^2=13^2+(35\sqrt3)^2=169+3{,}675=3{,}844$, and $AC=62$, choice (B).

{{fig:p-ahsme98}}`
    },
    "p-umd12": {
      kind: "practice", slug: "2012-umd-hsmc-part-i-23",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Name the circles $\omega_1,\omega_2,\omega_3,\omega_4$ in order around the figure, with centers $O_1,\dots,O_4$, and the touching points $A=\omega_1\cap\omega_2$, $B=\omega_2\cap\omega_3$, $C=\omega_3\cap\omega_4$, $D=\omega_4\cap\omega_1$. Each touching point lies on the segment joining the two centers. Triangle $O_2AB$ is isosceles (two radii), so $\angle O_2AB=90^\circ-\tfrac12\angle O_2$, and likewise $\angle O_1AD=90^\circ-\tfrac12\angle O_1$, where $\angle O_i$ is the angle of quadrilateral $O_1O_2O_3O_4$ at $O_i$. Since $O_1$, $A$, $O_2$ are collinear, $\angle DAB=180^\circ-\angle O_1AD-\angle O_2AB=\tfrac12(\angle O_1+\angle O_2)$. In the same way $\angle BCD=\tfrac12(\angle O_3+\angle O_4)$. These add to $\tfrac12\cdot360^\circ=180^\circ$, so $ABCD$ is cyclic: choice (A).`
    },
    "pp-equilateral": {
      kind: "practice", proof: true,
      problem: String.raw`$O$ is the center of equilateral triangle $ABC$, and $P\ne O$ is a point inside the triangle with $\angle BPC=120^\circ$. Prove that $B$, $P$, $O$, $C$ are concyclic.`,
      solution: String.raw`$O$ is the circumcenter of $ABC$, so $\angle BOC$ is the central angle on arc $BC$, twice the inscribed angle $\angle BAC=60^\circ$: $\angle BOC=120^\circ$ ({{ref:fig:pp-equilateral}}). Both $O$ and $P$ are inside the triangle, so they lie on the same side of $BC$ as $A$, and they see $BC$ under the same angle, $120^\circ$. By the equal-angle test, $B$, $P$, $O$, $C$ are concyclic. (The condition $P\ne O$ makes these four distinct points; for $P=O$ there are only three, which always lie on a circle.)

{{fig:pp-equilateral}}`
    },
    "c-limit": {
      kind: "checkpoint",
      q: String.raw`Chord $AB$ cuts off an arc of $100^\circ$, and $C$ moves along the other arc toward $A$. What happens to $\angle ACB$?`,
      choices: [String.raw`It stays $50^\circ$`, String.raw`It grows toward $90^\circ$`, String.raw`It shrinks toward $0^\circ$`, String.raw`It grows toward $100^\circ$`],
      answer: "A",
      solution: String.raw`An inscribed angle depends only on its arc, so it stays $\tfrac12\cdot100^\circ=50^\circ$ wherever $C$ is on that arc ({{ref:fig:c-limit}}). In the limit, the angle between the tangent at $A$ and the chord $AB$ is still $50^\circ$: that is the {{ref:thm-tc}}.

{{fig:c-limit}}`
    },
    "ex-vertex": {
      kind: "example",
      title: "The tangent at a vertex",
      problem: String.raw`Triangle $ABC$ has $\angle B=70^\circ$ and $\angle C=40^\circ$. The tangent at $A$ to its circumcircle meets line $BC$ at $P$, with $B$ between $P$ and $C$. Find $\angle APB$.`,
      solution: String.raw`__Reading the figure.__ A tangent at a vertex and a side from that vertex: the angle between them is an inscribed angle from the opposite vertex ({{ref:fig:vertex}}).

{{fig:vertex}}

__The computation.__ By the {{ref:thm-tc}}, the angle between the tangent $AP$ and the chord $AB$ equals the inscribed angle on $AB$ from the other side, $\angle ACB=40^\circ$: so $\angle PAB=40^\circ$. In triangle $APB$, $\angle ABP=180^\circ-\angle ABC=110^\circ$. So $\angle APB=180^\circ-40^\circ-110^\circ=30^\circ$.

__A similarity for later.__ Triangles $PAB$ and $PCA$ share the angle at $P$, and $\angle PAB=\angle PCA$, so they are similar. A tangent from a point on a side line, with the inscribed angle it creates, is a standard source of similar triangles; {{ref:pp-ratio}} uses this one.`
    },
    "c-tc": {
      kind: "checkpoint",
      q: String.raw`The tangent at $A$ to a circle makes an angle of $35^\circ$ with the chord $AB$. Find the inscribed angle $\angle ACB$ for a point $C$ on the arc on the other side, in degrees.`,
      answer: "35",
      solution: String.raw`By the {{ref:thm-tc}} they are equal: $35^\circ$ ({{ref:fig:c-tc}}). (The arc inside the angle is $70^\circ$.)

{{fig:c-tc}}`
    },
    "ex-mbmt22": {
      kind: "example", slug: "2022-mbmt-upper-geometry-7",
      title: "Tangency turns a parallel into an arc",
      solution: String.raw`__The tangent point.__ $D$ is on the circle and on line $AB$, which is tangent to the circle, so the circle touches $AB$ at $D$ ({{ref:fig:mbmt22}}).

{{fig:mbmt22}}

__The angle.__ $DE\parallel BC$, so $\angle ADE=\angle ABC=40^\circ$ (corresponding angles). By the {{ref:thm-tc}}, the angle between the tangent $DA$ and the chord $DE$ equals half the arc $DE$ inside it, so that arc is $80^\circ$.

The central angle on that arc is $\angle DOE=80^\circ$. (The arc inside $\angle ADE$ is the arc $DE$ not containing $C$, because $C$ is on the other side of $DE$ from $A$; the central angle on it is the convex angle $\angle DOE$.)`
    },
    "p-calgary24": {
      kind: "practice", slug: "2024-calgary-junior-math-contest-4",
      answer: "75", prompt: "Enter the angle in degrees.",
      solution: String.raw`The arcs are $\tfrac5{12}\cdot360^\circ=150^\circ$ and $210^\circ$. The acute angle between the tangent at $A$ and the chord $AB$ is the one containing the minor arc, so by the {{ref:thm-tc}} it is $\tfrac12\cdot150^\circ=75^\circ$.`
    },
    "p-amc11": {
      kind: "practice", slug: "2011-amc-12b-6",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`The arcs are $144^\circ$ and $216^\circ$ ({{ref:fig:p-amc11}}). By the {{ref:thm-tc}}, each tangent makes an angle of $\tfrac12\cdot144^\circ=72^\circ$ with chord $BC$, so in triangle $ABC$, $\angle BAC=180^\circ-2\cdot72^\circ=36^\circ$, choice (C). (Equivalently, quadrilateral $ABOC$ has right angles at $B$ and $C$, so $\angle A=180^\circ-144^\circ$.)

{{fig:p-amc11}}`
    },
    "p-ahsme90": {
      kind: "practice", slug: "1990-ahsme-14",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $\angle A=x$ (in degrees). By the {{ref:thm-tc}}, the tangents at $B$ and $C$ make angles $\angle DBC=\angle DCB=x$ with $BC$, so $\angle D=180^\circ-2x$. The base angles are $\angle ABC=\tfrac12(180^\circ-x)$, and the condition $\angle ABC=2\angle D$ gives $\tfrac12(180-x)=2(180-2x)$, so $7x=540$ and $x=\tfrac{540}{7}$ degrees, which is $\tfrac37\pi$ radians: choice (A). (Check: $\angle D=\tfrac{180}{7}$ degrees, and $\angle ABC=\tfrac{360}{7}$, twice it.)`
    },
    "pp-tangent-parallel": {
      kind: "practice", proof: true,
      problem: String.raw`In acute triangle $ABC$, $BE$ and $CF$ are altitudes. Prove that the tangent at $A$ to the circumcircle of $ABC$ is parallel to $EF$.`,
      solution: String.raw`Let $t$ be the tangent at $A$, and $X$ a point of $t$ on the other side of line $AC$ from $B$ ({{ref:fig:pp-tangent-parallel}}). By the {{ref:thm-tc}} (chord $AC$, with $B$ on the other side), $\angle XAC=\angle ABC$. The right angles $\angle BEC=\angle BFC$ put $B$, $C$, $E$, $F$ on the circle with diameter $BC$, so $\angle AEF=\angle ABC$ (the exterior angle of the cyclic quadrilateral $BCEF$ at $E$; Section G2.3.4). Hence $\angle XAE=\angle XAC=\angle AEF$. These are alternate angles for the lines $t$ and $EF$ cut by line $AC$, because $X$ and $F$ are on opposite sides of $AC$ ($F$ is on side $AB$, on $B$'s side). So $t\parallel EF$.

{{fig:pp-tangent-parallel}}`
    },
    "c-arcs": {
      kind: "checkpoint",
      q: String.raw`Chords $AC$ and $BD$ of a circle are perpendicular, and arc $AB$ (the one not containing $C$ or $D$) is $70^\circ$. Find arc $CD$ in degrees.`,
      answer: "110",
      solution: String.raw`Let the chords cross at $P$ ({{ref:fig:c-arcs}}). The angle between crossing chords is half the sum of the arcs they cut off, so $90^\circ=\angle APB=\tfrac12(70^\circ+\overset{\frown}{CD})$, and arc $CD=110^\circ$.

{{fig:c-arcs}}`
    },
    "ex-perp": {
      kind: "example",
      title: "The radius from four pieces",
      problem: String.raw`Chords $AC$ and $BD$ of a circle are perpendicular and meet at $P$, with $PA=2$, $PC=8$ and $PB=4$. Find the radius.`,
      solution: String.raw`__The missing piece.__ Power of a point at $P$ gives $PB\cdot PD=PA\cdot PC=16$, so $PD=4$ ({{ref:fig:ex-perp}}).

__The theorem.__ The right angles at $P$ give $AB^2=2^2+4^2=20$ and $CD^2=8^2+4^2=80$, and by the {{ref:thm-perp}}, $4R^2=AB^2+CD^2=100$. So $R=5$.

__A check with the other pair.__ $BC^2=4^2+8^2=80$ and $DA^2=4^2+2^2=20$ also add to $100$. In general $4R^2=PA^2+PB^2+PC^2+PD^2$ for perpendicular chords.

{{fig:ex-perp}}`
    },
    "p-ahsme57": {
      kind: "practice", slug: "1957-ahsme-46",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`The chords cross at right angles, so by the {{ref:thm-perp}} the diameter $2R$ satisfies $4R^2=3^2+4^2+6^2+2^2=65$ (one side from each pair of adjacent pieces, as in {{ref:ex-perp}}) ({{ref:fig:p-ahsme57}}). So the diameter is $\sqrt{65}$, choice (E). (The pieces are consistent: $3\cdot4=6\cdot2$.)

{{fig:p-ahsme57}}`
    },
    "pp-arcs": {
      kind: "practice",
      problem: String.raw`Chords $AC$ and $BD$ are perpendicular, with $A$, $B$, $C$, $D$ in this order on the circle. Arc $AB$ is $80^\circ$ and arc $BC$ is $130^\circ$. Find arc $DA$ in degrees.`,
      answer: "50",
      solution: String.raw`By the {{ref:thm-perp}}, $\overset{\frown}{BC}+\overset{\frown}{DA}=180^\circ$, so arc $DA=50^\circ$ ({{ref:fig:pp-arcs}}). (And arc $CD=100^\circ$; the four add to $360^\circ$.)

{{fig:pp-arcs}}`
    },
    "pp-radius": {
      kind: "practice",
      problem: String.raw`Perpendicular chords $AC$ and $BD$ cross inside a circle, with $AB=6$ and $CD=8$. Find the radius.`,
      answer: "5",
      solution: String.raw`$4R^2=AB^2+CD^2=100$ by the {{ref:thm-perp}}, so $R=5$ ({{ref:fig:pp-radius}}). The position of the crossing point does not matter.

{{fig:pp-radius}}`
    },
    "c-signs": {
      kind: "checkpoint",
      q: String.raw`Lines $AB$ and $CD$ meet at $P$. $P$ lies between $A$ and $B$, but $C$ and $D$ are on the same side of $P$, and $PA\cdot PB=PC\cdot PD$ as lengths. Can $A$, $B$, $C$, $D$ be concyclic?`,
      choices: ["Yes, always", "No: the signed products have opposite signs", "Only if the lines are perpendicular", "Only if PA = PC"],
      answer: "B",
      solution: String.raw`For concyclic points the signed products along the two lines both equal the power of $P$ (Section G2.2.5) ({{ref:fig:c-signs}}). Here one signed product is negative ($A$, $B$ on opposite sides of $P$) and the other positive, so they cannot both equal one number. $P$ would have to be inside and outside the circle at once.

{{fig:c-signs}}`
    },
    "ex-tangent-test": {
      kind: "example",
      title: "Proving a tangent from lengths",
      problem: String.raw`In triangle $ABC$, $D$ is the point of side $AC$ with $AB^2=AD\cdot AC$. Prove that $AB$ is tangent to the circle through $B$, $C$, $D$, and that $\angle ABD=\angle ACB$.`,
      solution: String.raw`__The test.__ $A$ is on line $DC$ outside the segment $DC$, with $D$ between $A$ and $C$, and $AB^2=AD\cdot AC$. By the {{ref:thm-tangent-test}}, $AB$ is tangent at $B$ to the circle through $D$, $C$, $B$ ({{ref:fig:tangent-test}}).

{{fig:tangent-test}}

__The angle.__ By the {{ref:thm-tc}}, the angle between the tangent $BA$ and the chord $BD$ equals the inscribed angle on $BD$ from the other side, $\angle BCD$: so $\angle ABD=\angle ACB$.

__Why it matters.__ The equation $AB^2=AD\cdot AC$ is the same as similar triangles $ABD\sim ACB$, and the tangent is the geometric picture of that similarity. Recognizing $x^2=yz$ along a line as a tangent is a standard move.`
    },
    "c-tangent-len": {
      kind: "checkpoint",
      q: String.raw`Points $P$, $A$, $B$ lie on a line in this order, with $PA=2$ and $PB=8$, and $T$ is a point off the line with $PT=4$. Is line $PT$ tangent to the circle through $A$, $B$, $T$?`,
      choices: ["Yes", "No", "It depends on the angle at P"],
      answer: "A",
      solution: String.raw`$PT^2=16=2\cdot8=PA\cdot PB$, so the {{ref:thm-tangent-test}} applies, whatever the angle at $P$ ({{ref:fig:c-tangent-len}}).

{{fig:c-tangent-len}}`
    },
    "c-which": {
      kind: "checkpoint",
      q: String.raw`In {{ref:ex-hmmt12}}, the equation $BA^2=BD\cdot BC$ is the power of $B$ with respect to which circle?`,
      choices: [String.raw`$\omega_1$`, String.raw`$\omega_2$`, "Both", "Neither"],
      answer: "B",
      solution: String.raw`$BA$ is tangent to $\omega_2$ and $D$, $C$ are on $\omega_2$. With respect to $\omega_1$, $B$ is on the circle, so its power is $0$.`
    },
    "pp-converse": {
      kind: "practice",
      problem: String.raw`Lines $AB$ and $CD$ meet at a point $P$ outside both segments, with $A$ between $P$ and $B$ and $C$ between $P$ and $D$. Given $PA=2$, $AB=10$ and $PC=3$, find the length $CD$ for which $A$, $B$, $C$, $D$ are concyclic.`,
      answer: "5",
      solution: String.raw`Power of a point (Chapter G2.2) shows the condition below is necessary, and the {{ref:thm-outside}} that it is sufficient: they are concyclic exactly when $PC\cdot PD=PA\cdot PB=2\cdot12=24$, so $PD=8$ and $CD=8-3=5$ ({{ref:fig:pp-converse}}).

{{fig:pp-converse}}`
    },
    "pp-midpoint": {
      kind: "practice", proof: true,
      problem: String.raw`Two circles meet at $P$ and $Q$. A common tangent touches the first circle at $M$ and the second at $N$, and line $PQ$ meets segment $MN$ at $K$. Prove that $K$ is the midpoint of $MN$.`,
      solution: String.raw`Line $KPQ$ meets both circles at $P$ and $Q$, so $KP\cdot KQ$ is the power of $K$ with respect to each of them ({{ref:fig:pp-midpoint}}). With respect to the first circle the power is also $KM^2$, since $KM$ lies along the tangent at $M$; with respect to the second it is $KN^2$. Hence $KM^2=KP\cdot KQ=KN^2$, so $KM=KN$, and $K$, which lies on segment $MN$, is its midpoint. (The line $PQ$ is the radical axis of the two circles; Chapter G2.6 returns to it.)

{{fig:pp-midpoint}}`
    },
    "pp-tangent-test": {
      kind: "practice", proof: true,
      problem: String.raw`Triangle $ABC$ has $AB=6$ and $AC=9$, and $D$ is the point of side $AC$ with $AD=4$. Prove that $\angle ABD=\angle ACB$.`,
      solution: String.raw`$AB^2=36=4\cdot9=AD\cdot AC$, with $D$ between $A$ and $C$ ({{ref:fig:pp-tangent-test}}). By the {{ref:thm-tangent-test}}, $AB$ is tangent at $B$ to the circle through $B$, $C$, $D$, and by the {{ref:thm-tc}} the angle between the tangent $BA$ and the chord $BD$ equals the inscribed angle $\angle BCD$: $\angle ABD=\angle ACB$. (This is {{ref:ex-tangent-test}} with numbers; recognizing the pattern $36=4\cdot9$ is the step.)

{{fig:pp-tangent-test}}`
    },
    "ex-hmmt12": {
      kind: "example", slug: "2012-hmmt-february-geometry-4",
      title: "One circle for a length, one for an angle",
      solution: String.raw`__The length.__ $B$ is outside $\omega_2$, with tangent $BA$ and secant $BDC$, so $BA^2=BD\cdot BC=3\cdot16=48$ and $BA=4\sqrt3$ ({{ref:fig:two-circles-tangents}}).

{{fig:two-circles-tangents}}

__The angle.__ In $\omega_1$, the line $BD$ is the tangent at $B$ and $BE$ is a chord, so by the {{ref:thm-tc}}, $\angle DBE=\angle BAE$, the inscribed angle on $BE$ from the other side. $E$ lies on segment $AD$, so $\angle BAE=\angle BAD$.

__Similar triangles.__ Triangles $DBE$ and $DAB$ share the angle at $D$, and $\angle DBE=\angle DAB$, so $DBE\sim DAB$, with $D\leftrightarrow D$, $B\leftrightarrow A$, $E\leftrightarrow B$. Hence $\dfrac{EB}{BA}=\dfrac{DE}{DB}=\dfrac{DB}{DA}$, and
$$\frac{EB}{ED}=\frac{BA}{DB}=\frac{4\sqrt3}{3}.$$

__Checking the configuration.__ The similarity also gives $DE\cdot DA=DB^2$, the power of $D$ with respect to $\omega_1$, consistent with $E$ being the second point of $\omega_1$ on line $AD$. A coordinate check confirms that $E$ lies between $A$ and $D$.`
    },
    "pp-two-tangents": {
      kind: "practice", proof: true,
      problem: String.raw`Two circles meet at $A$ and $B$. The tangent to the first circle at $A$ meets the second circle again at $C$, and the tangent to the second circle at $A$ meets the first circle again at $D$. Prove that $AB^2=BC\cdot BD$.`,
      solution: String.raw`$AC$ is tangent to the first circle at $A$ and $AB$ is a chord of it, so by the {{ref:thm-tc}} $\angle BAC=\angle ADB$, the inscribed angle on $AB$ in the first circle ({{ref:fig:pp-two-tangents}}). Likewise $AD$ is tangent to the second circle at $A$, so $\angle BAD=\angle ACB$. Triangles $ABC$ and $DBA$ therefore have two pairs of equal angles ($\angle BAC=\angle BDA$, $\angle BCA=\angle BAD$), so $ABC\sim DBA$ with $A\leftrightarrow D$, $B\leftrightarrow B$, $C\leftrightarrow A$. Hence $\dfrac{AB}{DB}=\dfrac{BC}{BA}$, that is, $AB^2=BC\cdot BD$.

{{fig:pp-two-tangents}}`
    },
    "pp-ratio": {
      kind: "practice",
      problem: String.raw`Triangle $ABC$ has $AB=4$ and $AC=6$. The tangent at $A$ to its circumcircle meets line $BC$ at $P$. Find $\dfrac{PB}{PC}$.`,
      answer: "4/9",
      solution: String.raw`As in {{ref:ex-vertex}}, triangles $PAB$ and $PCA$ are similar ($\angle P$ shared, $\angle PAB=\angle PCA$ by the {{ref:thm-tc}}), with ratio $\dfrac{AB}{CA}=\dfrac23$ ({{ref:fig:pp-ratio}}). So $\dfrac{PA}{PC}=\dfrac23$ and $\dfrac{PB}{PA}=\dfrac23$, and multiplying, $\dfrac{PB}{PC}=\dfrac49$. (Power of $P$ agrees: $PA^2=PB\cdot PC$.)

{{fig:pp-ratio}}`
    },
    "p-gmy24": {
      hints: [
        String.raw`Is $DE$ parallel to $CA$? Which angle at $D$ could be compared with $\angle ACB$?`
      ],
      kind: "practice", slug: "2024-girls-in-math-at-yale-individual-9",
      answer: "231", prompt: "Enter the perimeter.",
      solution: String.raw`__A parallel.__ Call the circle $\omega$ ({{ref:fig:p-gmy24}}). It is tangent to $BC$ at $D$, so by the {{ref:thm-tc}} the angle between $DB$ and the chord $DE$ equals the inscribed angle on $DE$ from $A$: $\angle BDE=\angle DAE=\angle BAD=\angle ACB$. Equal corresponding angles give $DE\parallel CA$.

__An isosceles trapezoid.__ So $AEDF$ is a cyclic quadrilateral with $DE\parallel AF$: an isosceles trapezoid (Section G2.3.2), and $DF=AE=11$.

__Similar triangles at $P$.__ $PD$ is tangent to $\omega$ and $PEF$ is a secant, so triangles $PDE$ and $PFD$ share the angle at $P$, and $\angle PDE=\angle PFD$ (the {{ref:thm-tc}} again, on chord $DE$). Hence $\dfrac{PD}{PF}=\dfrac{PE}{PD}=\dfrac{DE}{FD}=\dfrac{10}{11}$. With $PE=x$: $PD=\tfrac{11}{10}x$ and $PF=\tfrac{121}{100}x$, and $PF-PE=EF=20$ gives $\tfrac{21}{100}x=20$, so $x=\tfrac{2{,}000}{21}$.

__The perimeter.__ $PD+PF+DF=\tfrac{2{,}200}{21}+\tfrac{2{,}420}{21}+11=220+11=231$.

{{fig:p-gmy24}}`
    },
    "r-tc": {
      kind: "practice",
      problem: String.raw`Chord $AB$ cuts off a minor arc of $100^\circ$. Find the acute angle between $AB$ and the tangent at $A$, in degrees.`,
      answer: "50",
      solution: String.raw`By the {{ref:thm-tc}}, it is half the minor arc: $50^\circ$ ({{ref:fig:r-tc}}).

{{fig:r-tc}}`
    },
    "r-vertex": {
      kind: "practice",
      problem: String.raw`The tangents at $B$ and $C$ to the circumcircle of acute triangle $ABC$ meet at $T$, and $\angle BTC=40^\circ$. Find $\angle BAC$ in degrees.`,
      answer: "70",
      solution: String.raw`By the {{ref:thm-tc}}, each tangent makes the angle $\angle BAC$ with the chord $BC$: $\angle TBC=\angle TCB=\angle BAC$ ({{ref:fig:r-vertex}}). The angles of triangle $TBC$ give $2\angle BAC+40^\circ=180^\circ$, so $\angle BAC=70^\circ$.

{{fig:r-vertex}}`
    },
    "r-perp": {
      kind: "practice",
      problem: String.raw`$ABCD$ is a cyclic quadrilateral whose diagonals are perpendicular, and $\angle ABD=52^\circ$. Find $\angle BDC$ in degrees.`,
      answer: "38",
      solution: String.raw`Let the diagonals meet at $P$ ({{ref:fig:r-perp}}). Triangle $ABP$ has a right angle at $P$, so $\angle BAC=90^\circ-52^\circ=38^\circ$. $\angle BDC$ and $\angle BAC$ stand on the same arc $BC$, so $\angle BDC=38^\circ$. (By arcs: $\angle ABD=52^\circ$ makes arc $AD=104^\circ$, and the {{ref:thm-perp}} gives arc $BC=76^\circ$.)

{{fig:r-perp}}`
    },
    "r-converse": {
      kind: "practice",
      problem: String.raw`Lines $AB$ and $CD$ meet at $P$, outside both segments, with $A$ between $P$ and $B$ and $C$ between $P$ and $D$. $PA=3$, $PB=8$, $PC=4$ and $PD=6$. What can be concluded?`,
      choices: [String.raw`$A$, $B$, $C$, $D$ are concyclic`, String.raw`$A$, $B$, $C$, $D$ are not concyclic`, "Nothing: the products only work for chords that cross inside", String.raw`$PB$ is tangent to the circle through $A$, $C$, $D$`],
      answer: "A",
      solution: String.raw`$PA\cdot PB=24=PC\cdot PD$, with both pairs on the same side of $P$, so the {{ref:thm-outside}} applies ({{ref:fig:r-converse}}).

{{fig:r-converse}}`
    },
    "r-tangent-num": {
      kind: "practice",
      problem: String.raw`$P$, $A$, $B$ lie on a line in this order, with $PA=4$ and $AB=5$, and $T$ is a point off the line. For which length $PT$ is line $PT$ tangent to the circle through $A$, $B$, $T$?`,
      answer: "6",
      solution: String.raw`Tangency is equivalent to $PT^2=PA\cdot PB=4\cdot9=36$: the {{ref:thm-tangent-test}} gives one direction and power of a point the other ({{ref:fig:r-tangent-num}}). So $PT=6$.

{{fig:r-tangent-num}}`
    },
    "r-right": {
      kind: "practice",
      problem: String.raw`Convex quadrilateral $ABCD$ has $\angle ABC=\angle ADC=90^\circ$ and $\angle BAC=25^\circ$. Find $\angle BDC$ in degrees.`,
      answer: "25",
      solution: String.raw`The right angles stand on $AC$, so $A$, $B$, $C$, $D$ lie on the circle with diameter $AC$ ({{ref:fig:r-right}}). $\angle BDC$ and $\angle BAC$ stand on the same arc $BC$, from the same side, so $\angle BDC=25^\circ$.

{{fig:r-right}}`
    },
    "r-strategy": {
      kind: "practice",
      problem: String.raw`Triangle $ABC$ has $AB=AC$ and $\angle A=40^\circ$. $D$ is a point of its circumcircle on the arc $BC$ not containing $A$. Find $\angle BDC$ in degrees.`,
      answer: "140",
      solution: String.raw`$ABDC$ is a cyclic quadrilateral with $A$ and $D$ opposite, so $\angle BDC=180^\circ-40^\circ=140^\circ$ ({{ref:fig:r-strategy}}). (The isosceles data is not needed.)

{{fig:r-strategy}}`
    },
    "r-two-tangents": {
      kind: "practice",
      problem: String.raw`Tangents from $P$ touch a circle at $A$ and $B$, and $\angle APB=50^\circ$. $C$ is a point on the major arc $AB$. Find $\angle ACB$ in degrees.`,
      answer: "65",
      solution: String.raw`Triangle $PAB$ is isosceles (equal tangents), so $\angle PAB=65^\circ$ ({{ref:fig:r-two-tangents}}). By the {{ref:thm-tc}}, this is the inscribed angle on $AB$ from the other side: $\angle ACB=65^\circ$.

{{fig:r-two-tangents}}`
    },
    "r-parallel-proof": {
      kind: "practice", proof: true,
      problem: String.raw`Two circles touch externally at $T$. A line through $T$ meets the first circle again at $A$ and the second again at $B$. Prove that the tangents at $A$ and $B$ are parallel.`,
      solution: String.raw`Let $t$ be the common tangent at $T$, $a$ the tangent at $A$ and $b$ the tangent at $B$ ({{ref:fig:r-parallel-proof}}). In the first circle, the angle between $a$ and the chord $AT$ and the angle between $t$ and $TA$ are both half the arc $AT$ between them, by the {{ref:thm-tc}}; so they are equal (the two tangents at the ends of a chord make an isosceles triangle with it). Likewise, in the second circle, $b$ and $t$ make equal angles with the chord $TB$. The angles that $t$ makes with $TA$ and with $TB$, on the two sides of $T$, are vertical angles. So $a$ and $b$ make equal angles with line $AB$, at $A$ and $B$, on opposite sides of it: they are alternate angles, and $a\parallel b$.

{{fig:r-parallel-proof}}`
    },
    "r-ahsme56": {
      kind: "practice", slug: "1956-ahsme-49",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let the third tangent touch the circle at $T$ and the tangents from $P$ touch at $X$ (on line $PA$) and $Y$ (on line $PB$). Equal tangents make $OA$ the bisector of the angle $XOT$ and $OB$ the bisector of $TOY$, so $\angle AOB=\tfrac12\angle XOY$. Quadrilateral $PXOY$ has right angles at $X$ and $Y$, so $\angle XOY=180^\circ-40^\circ=140^\circ$, and $\angle AOB=70^\circ$, choice (E).`
    },
    "r-ahsme72": {
      kind: "practice", slug: "1972-ahsme-32",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`Power of a point at $E$: $CE\cdot ED=AE\cdot EB$, so $CE=\tfrac{12}{3}=4$. The chords are perpendicular, so $(2R)^2=AE^2+EB^2+CE^2+ED^2=4+36+16+9=65$ ({{ref:thm-perp}}). The diameter is $\sqrt{65}$, choice (B).`
    },
    "r-mbmt25": {
      kind: "practice", slug: "2025-mbmt-upper-geometry-7",
      answer: "64", prompt: "Enter the perimeter.",
      solution: String.raw`The bisector of $\angle A$ meets the circumcircle at the midpoint of arc $BC$, so $PB=PC$ ({{ref:fig:r-mbmt25}}). In the isosceles triangle $PBC$, the perpendicular from $P$ meets $BC$ at its midpoint: $BY=15$. Then $PB=\sqrt{15^2+8^2}=17$, and the perimeter is $17+17+30=64$.

{{fig:r-mbmt25}}`
    },
    "ch-hmmt14": {
      hints: [
        String.raw`Is $ABCD$ cyclic? If not, is there a point that sees $CD$ as $A$ does, but from the other side?`
      ],
      kind: "practice", slug: "2014-hmmt-february-geometry-4",
      answer: "28", prompt: String.raw`Enter $\angle ACD$ in degrees.`,
      solution: String.raw`__Why the obvious test fails.__ $A$ and $B$ see $CD$ under $98^\circ$ and $82^\circ$ from the same side; the angles are supplementary, not equal, so $ABCD$ is not cyclic.

__Reflect.__ Let $A'$ be the reflection of $A$ in line $CD$. Then $\angle DA'C=98^\circ$, and $A'$ is on the other side of $CD$ from $B$. In quadrilateral $BCA'D$ the angles at $B$ and $A'$ are opposite and add to $180^\circ$, so it is cyclic.

__Equal chords.__ $A'D=AD=BC$. In the cyclic quadrilateral $BCA'D$, the opposite sides $BC$ and $A'D$ are equal chords, so the quadrilateral is an isosceles trapezoid with $CA'\parallel BD$.

Finally, $\angle ACD=\angle A'CD$ (reflection), and $\angle A'CD=\angle CDB$ (alternate angles, $CA'\parallel BD$). In triangle $BCD$, $\angle CDB=180^\circ-82^\circ-70^\circ=28^\circ$.`
    },
    "ch-smt19": {
      hints: [
        String.raw`Where does line $PQ$ meet $MN$? What is the power of that point with respect to each circle?`
      ],
      kind: "practice", slug: "2019-smt-geometry-4",
      answer: "6", prompt: String.raw`Enter $QM^2$.`,
      solution: String.raw`__The midpoint.__ Line $PQ$ meets $MN$ at its midpoint $X$ ({{ref:pp-midpoint}}) ({{ref:fig:ch-smt19}}). Write $XM=XN=t$ and $XQ=q$, so $XP=q+3$ and $t^2=q(q+3)$ (power of $X$).

__A similarity.__ $XN^2=XQ\cdot XP$ says $\dfrac{XN}{XQ}=\dfrac{XP}{XN}$, and triangles $XNQ$ and $XPN$ share the angle at $X$, so they are similar: $\dfrac{NQ}{PN}=\dfrac{XN}{XP}$. With $NQ=2$ and $PN=MN=2t$: $\dfrac{2}{2t}=\dfrac{t}{q+3}$, so $t^2=q+3$.

__Solving.__ $q(q+3)=q+3$ gives $q=1$, $t=2$: $XM=XN=2$ and $XQ=1$.

__The length.__ Put $X$ at the origin and $MN$ on the $x$-axis, $M=(-2,0)$, $N=(2,0)$, and $Q=(x,y)$. Then $x^2+y^2=1$ and $(x-2)^2+y^2=4$ give $x=\tfrac14$, and $QM^2=(x+2)^2+y^2=1+4x+4=6$.

{{fig:ch-smt19}}`
    },
    "ch-hmmt24": {
      hints: [
        String.raw`Let $\omega$ touch $BC$ at $W$, with $BZ=BW=t$. What are the powers of $A$ and of $C$?`
      ],
      kind: "practice", slug: "2024-hmmt-november-general-7",
      answer: "40sqrt(3)/39", prompt: "Enter the radius.",
      solution: String.raw`__Setup.__ Drop the perpendicular from $A$ to $BC$: with $\angle B=60^\circ$ its foot is $\tfrac52$ from $B$ and its length is $\tfrac{5\sqrt3}2$, so $AC^2=\left(\tfrac{11}2\right)^2+\tfrac{75}4=49$ and $AC=7$ ({{ref:fig:ch-hmmt24}}). Let $\omega$ touch $BC$ at $W$; equal tangents give $BZ=BW=t$, and the center lies on the bisector of $\angle B$, so the radius is $r=t\tan30^\circ=\tfrac{t}{\sqrt3}$.

__The parallel.__ $ZY\parallel BC$, so triangle $AZY$ is similar to triangle $ABC$: $AY=AC\cdot\dfrac{AZ}{AB}=\dfrac{7(5-t)}{5}$. Power of $A$: $AZ^2=AX\cdot AY$, so $AX=\dfrac{(5-t)^2}{AY}=\dfrac{5(5-t)}{7}$.

__Power of $C$.__ $CW^2=CY\cdot CX$: $(8-t)^2=\left(7-\tfrac{7(5-t)}5\right)\left(7-\tfrac{5(5-t)}7\right)=\dfrac{7t}{5}\cdot\dfrac{24+5t}{7}$. So $5(8-t)^2=t(24+5t)$, which simplifies to $320-80t=24t$ and $t=\tfrac{40}{13}$.

__The radius.__ $r=\dfrac{40}{13\sqrt3}=\dfrac{40\sqrt3}{39}$. Check: $AY=\tfrac{35}{13}$ and $AX=\tfrac{125}{91}$ lie between $0$ and $7$ in the order $C,Y,X,A$.

{{fig:ch-hmmt24}}`
    },
    "ch-pumac25": {
      hints: [
        String.raw`$M$ is on two chords: $AD$, and the chord along line $MN$. How do its two products compare?`
      ],
      kind: "practice", slug: "2025-pumac-division-a-geometry-3",
      answer: "138", prompt: "Enter the sum.",
      solution: String.raw`__The chord through $M$.__ Line $MN$ is the midline of the trapezoid, of length $\tfrac12(20+22)=21$, and by symmetry it meets the circle at $K$ (beyond $M$) and at $K'$ (beyond $N$) with $NK'=MK$ ({{ref:fig:ch-pumac25}}). Let $MK=k$ and $AM=m$. $M$ is inside the circle, on chord $AD$ with $MA=MD=m$, so power of $M$ gives $k(k+21)=m^2$.

__Integers.__ Multiply by $4$: $(2k+21)^2-(2m)^2=441$, so $(2k+21-2m)(2k+21+2m)=441=3^2\cdot7^2$. The factor pairs $(u,v)$ with $u<v$ are $(1,441)$, $(3,147)$, $(7,63)$, $(9,49)$, giving $2k+21=\tfrac{u+v}2=221,75,35,29$ and $k=100,27,7,4$ (with $m=110,36,14,10$). Each gives a real trapezoid, since a leg $2m$ of at least $20$ exceeds the horizontal offset $1$.

The sum asked for is $100+27+7+4=138$.

{{fig:ch-pumac25}}`
    },
    "ch-tangents": {
      hints: [
        String.raw`What are the tangent–chord angles at $A$ and at $B$? How does $\angle ATB$ compare with $\angle AQB$?`
      ],
      kind: "practice", proof: true,
      problem: String.raw`Two circles meet at $P$ and $Q$. A line through $P$ meets the first circle again at $A$ and the second again at $B$, with $P$ between $A$ and $B$. The tangents at $A$ (to the first circle) and at $B$ (to the second) meet at $T$. Prove that $A$, $T$, $B$, $Q$ are concyclic.`,
      solution: String.raw`By the {{ref:thm-tc}} in the first circle, the angle between the tangent $AT$ and the chord $AP$ equals the inscribed angle on $AP$ from $Q$: $\angle TAB=\angle TAP=\angle AQP$ ({{ref:fig:ch-tangents}}). In the second circle, $\angle TBA=\angle TBP=\angle BQP$. So in triangle $ATB$, $\angle ATB=180^\circ-\angle TAB-\angle TBA=180^\circ-(\angle AQP+\angle PQB)=180^\circ-\angle AQB$. $T$ and $Q$ lie on opposite sides of line $AB$, so in quadrilateral $ATBQ$ the opposite angles at $T$ and $Q$ add to $180^\circ$, and it is cyclic by the opposite-angle test.

{{fig:ch-tangents}}`
    }
  },
  review: { title: "Review Problems", items: ["r-tc", "r-strategy", "r-right", "r-perp", "r-vertex", "r-ahsme56", "r-two-tangents", "r-converse", "r-ahsme72", "r-tangent-num", "r-mbmt25", "r-parallel-proof"] },
  challenge: { title: "Challenge Problems", items: ["ch-hmmt24", "ch-pumac25", "ch-tangents", "ch-hmmt14", "ch-smt19"] },
  marks: { hard: ["pp-equilateral", "p-gmy24", "ch-tangents"] }
};
