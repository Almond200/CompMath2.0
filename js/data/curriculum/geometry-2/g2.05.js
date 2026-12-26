// New curriculum, Geometry II, Chapter G2.5: Ptolemy's Theorem and Stewart's Theorem (geometry-2/G2.5).
// Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/G2.5.md (batch plan:
// curriculum/batches/B1-circles.md). Markup as in g2.02.js; proof problems have `proof: true`.
// Every number is checked by tools/curriculum/verify/g2_05.py; figures by figures/g2_05.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["geometry-2/G2.5"] = {
  title: "Ptolemy's Theorem and Stewart's Theorem",
  opening: {
    body: String.raw`Chapters G2.3 and G2.4 found circles and used them to move angles. Every length came from similar triangles built by hand, one pair at a time. This chapter gives two equations that do that work once and for all. Ptolemy's theorem relates the four sides and two diagonals of a cyclic quadrilateral. Stewart's theorem gives the length of any segment from a vertex of a triangle to the opposite side.

{{item:open-rect}}

That checkpoint is no accident: Ptolemy's theorem contains the Pythagorean theorem as its rectangular case. Its proof (Section G2.5.1) builds one auxiliary point, and the same construction, applied to a quadrilateral that is not cyclic, gives an inequality (Section G2.5.2) and a new test for concyclic points (Section G2.5.3). Section G2.5.4 applies it to regular polygons and proves the Simson line. Section G2.5.5 proves Stewart's theorem. Section G2.5.6 turns to area: Brahmagupta's formula for cyclic quadrilaterals, and quadrilaterals with an incircle.

### What you need

- Similar triangles, by AA and SAS (G1.3.1).
- Inscribed angles and the concyclicity tests, especially equal angles (Section G2.3.3).
- The Pythagorean theorem, and dropping a perpendicular to handle a $60^\circ$ or $120^\circ$ angle (G1.4).
- Heron's formula (G1.6.5); equal tangent lengths and Pitot's theorem for quadrilaterals with an incircle (G1.7.6).
- For Section G2.5.2, the AM–GM inequality for two numbers (A2.11).`
  },
  sections: {
    "G2.5.1": {
      body: String.raw`The opening Checkpoint tested one cyclic quadrilateral, a rectangle, and the combination $AB\cdot CD+AD\cdot BC-AC\cdot BD$ came out to $0$. It is $0$ for every cyclic quadrilateral.

{{fig:ptolemy-proof}}

:::theorem thm-ptolemy | Ptolemy's theorem | Ptolemy's theorem
If $A$, $B$, $C$, $D$ lie on a circle in this order, then
$$AC\cdot BD=AB\cdot CD+AD\cdot BC.$$
The product of the diagonals equals the sum of the products of the two pairs of opposite sides.
:::

__Proof.__ The proof splits the diagonal $BD$ into two pieces, each found from a pair of similar triangles. Choose the point $E$ of segment $BD$ with $\angle BAE=\angle CAD$ ({{ref:fig:ptolemy-proof}}). (It exists because ray $AC$ lies inside $\angle BAD$, so $\angle CAD<\angle BAD$.)

- Triangles $ABE$ and $ACD$: $\angle BAE=\angle CAD$ by the choice of $E$, and $\angle ABE=\angle ABD=\angle ACD$, inscribed angles on arc $AD$. So they are similar, and $\dfrac{BE}{CD}=\dfrac{AB}{AC}$, that is, $BE=\dfrac{AB\cdot CD}{AC}$.
- Triangles $ABC$ and $AED$: $\angle BAC$ and $\angle EAD$ differ from the equal angles $\angle BAE$ and $\angle CAD$ by the same angle $\angle EAC$, so $\angle BAC=\angle EAD$; and $\angle ACB=\angle ADB=\angle ADE$, inscribed angles on arc $AB$. So they are similar, and $\dfrac{ED}{BC}=\dfrac{AD}{AC}$, that is, $ED=\dfrac{AD\cdot BC}{AC}$.

Since $E$ is on segment $BD$, $BD=BE+ED=\dfrac{AB\cdot CD+AD\cdot BC}{AC}$. Multiplying by $AC$ gives the theorem. $\square$

{{item:c-order}}

The order matters: the products on the right pair __opposite__ sides, and the left side multiplies the __diagonals__. Writing the four points in their order around the circle first prevents the commonest error.

### The equilateral triangle

:::corollary cor-equilateral | A point on the arc of an equilateral triangle | arc-point corollary
If $ABC$ is equilateral and $P$ lies on the arc $BC$ of its circumcircle not containing $A$, then $PA=PB+PC$.
:::

__Proof.__ The points are in the order $A$, $B$, $P$, $C$ around the circle, so {{ref:thm-ptolemy}} for $ABPC$ gives $PA\cdot BC=AB\cdot PC+AC\cdot PB$. All three sides of the triangle are equal, and dividing by the side gives $PA=PB+PC$. $\square$

{{item:c-equilateral}}

{{item:ex-smt13}}

### Practice

{{item:p-ahsme57}}

{{item:p-amc04}}

{{item:p-lehigh11}}

{{item:p-mmaths18}}`
    },
    "G2.5.2": {
      body: String.raw`What if $ABCD$ is not cyclic? The proof of {{ref:thm-ptolemy}} used the circle twice, to get $\angle ABD=\angle ACD$ and $\angle ADB=\angle ACB$. Without the circle, the auxiliary point can still be built, but it is no longer on the diagonal.

{{fig:ptolemy-inequality}}

:::theorem thm-ptolemy-ineq | Ptolemy's inequality | Ptolemy inequality
For every convex quadrilateral $ABCD$,
$$AC\cdot BD\le AB\cdot CD+AD\cdot BC,$$
with equality exactly when $ABCD$ is cyclic.
:::

__Proof.__ Build $E$ so that triangle $ABE$ is similar to triangle $ACD$, turned the same way round: $\angle BAE=\angle CAD$, on the same side of $AB$ as $D$, and $AE=\dfrac{AB\cdot AD}{AC}$ ({{ref:fig:ptolemy-inequality}}).

- Triangles $ABE$ and $ACD$ are similar by SAS ($\tfrac{AB}{AC}=\tfrac{AE}{AD}$, with the angle at $A$ equal), so $BE=\dfrac{AB\cdot CD}{AC}$.
- Triangles $ABC$ and $AED$: $\angle BAC=\angle EAD$ (as in the proof of {{ref:thm-ptolemy}}, both differ from the equal angles $\angle BAE$ and $\angle CAD$ by $\angle EAC$), and $\dfrac{AB}{AE}=\dfrac{AC}{AD}$ from the definition of $AE$. So they are similar by SAS, and $ED=\dfrac{AD\cdot BC}{AC}$.

Now no circle is needed: by the triangle inequality, $BD\le BE+ED$, and multiplying by $AC$ gives the inequality. Equality holds exactly when $E$ lies on segment $BD$. Section G2.5.3 shows that this happens exactly when $ABCD$ is cyclic; {{ref:thm-ptolemy}} already gives equality in that case. $\square$

{{item:c-ineq}}

{{item:ex-kite}}

The inequality gives a bound, and the cyclic case shows the bound is reached. That two-step pattern, a bound and then a configuration that attains it, is the standard shape of a maximum problem.

### Practice

{{item:pp-largest}}

{{item:pp-amgm}}

{{item:p-own-right}}`
    },
    "G2.5.3": {
      body: String.raw`Section G2.5.2 found that equality in Ptolemy's inequality comes exactly when the auxiliary point $E$ lands on the diagonal. So suppose the six lengths of a convex quadrilateral satisfy Ptolemy's equation. Must it be cyclic?

:::theorem thm-ptolemy-converse | Converse of Ptolemy's theorem | converse of Ptolemy's theorem
If a convex quadrilateral $ABCD$ satisfies $AC\cdot BD=AB\cdot CD+AD\cdot BC$, then it is cyclic.
:::

__Proof.__ Build $E$ as in the proof of the {{ref:thm-ptolemy-ineq}}. Equality in $BD\le BE+ED$ puts $E$ on segment $BD$, so ray $BE$ is ray $BD$, and $\angle ABD=\angle ABE=\angle ACD$ (similar triangles $ABE$ and $ACD$). The points $B$ and $C$ see segment $AD$ under equal angles, from the same side because $ABCD$ is convex, so $A$, $B$, $C$, $D$ are concyclic by the equal-angle test (Section G2.3.3). $\square$

This is a seventh test for concyclic points, and the first that uses only lengths of the quadrilateral itself. It is most useful when the six lengths are known or related by an equation.

{{item:c-converse}}

{{item:ex-pompeiu}}

### Practice

{{item:pp-converse-bisect}}

{{item:p-mmaths16}}

{{item:p-hmmt01}}`
    },
    "G2.5.4": {
      body: String.raw`### Regular polygons

In a regular polygon all vertices lie on one circle, and chords spanning the same number of sides are equal. Any four vertices form a cyclic quadrilateral, so {{ref:thm-ptolemy}} gives an equation among a few chord lengths.

{{item:ex-pentagon}}

{{item:c-pentagon}}

### The Simson line

Perpendiculars from a point of the circumcircle to the three sides have a surprising property. The proof is an angle chase through the hidden circles of Chapter G2.3.

{{fig:simson}}

:::theorem thm-simson | The Simson line | Simson line theorem
Let $P$ be a point of the circumcircle of triangle $ABC$, and let $D$, $E$, $F$ be the feet of the perpendiculars from $P$ to the lines $BC$, $CA$, $AB$. Then $D$, $E$, $F$ are collinear.
:::

__Proof.__ Take $P$ on the arc $BC$ not containing $A$, as in {{ref:fig:simson}}, with $D$ on side $BC$, $E$ on side $CA$, and $F$ on line $AB$ beyond $B$; the other positions are handled the same way.

- $\angle PDC=\angle PEC=90^\circ$, so $P$, $D$, $E$, $C$ lie on the circle with diameter $PC$. $E$ and $C$ are on the same side of line $PD$, so $\angle PED=\angle PCD$ (inscribed angles on chord $PD$).
- $\angle PEA=\angle PFA=90^\circ$, so $P$, $E$, $F$, $A$ lie on the circle with diameter $PA$. $E$ and $A$ are on the same side of line $PF$, so $\angle PEF=\angle PAF$ (on chord $PF$).
- $\angle PCD=\angle PCB$ and $\angle PAF=\angle PAB$, and these are equal: inscribed angles on arc $PB$ of the circumcircle.

So $\angle PED=\angle PEF$. The points $D$ and $F$ are on the same side of line $PE$, so the rays $ED$ and $EF$ make the same angle with ray $EP$ on the same side: they are the same ray, and $D$, $E$, $F$ lie on one line, the Simson line of $P$. $\square$

Conversely, if the three feet are collinear then $P$ is on the circumcircle; we do not need this direction.

{{item:c-simson}}

### Practice

{{item:p-lehigh18}}

{{item:pp-square}}

{{item:pp-simson-parallel}}`
    },
    "G2.5.5": {
      body: String.raw`Ptolemy's theorem needs a circle. Stewart's theorem needs only a triangle and a point on one side, and it finds the one length that similar triangles cannot: a segment from a vertex to any point of the opposite side.

{{fig:stewart}}

:::theorem thm-stewart | Stewart's theorem | Stewart's theorem
In triangle $ABC$, let $D$ be a point of side $BC$, and write $a=BC$, $b=CA$, $c=AB$, $d=AD$, $m=BD$, $n=DC$, so $a=m+n$. Then
$$b^2m+c^2n=a\left(d^2+mn\right).$$
:::

__Proof.__ Put line $BC$ on a number line with $D$ at $0$, so $B=-m$ and $C=n$, and let $H=h$ be the foot of the perpendicular from $A$, with $AH=k$ ({{ref:fig:stewart}}). Three right triangles share the leg $AH$:
$$\begin{gathered}c^2=k^2+(h+m)^2,\qquad d^2=k^2+h^2,\\b^2=k^2+(h-n)^2.\end{gathered}$$
Subtracting the middle equation, $c^2=d^2+m^2+2hm$ and $b^2=d^2+n^2-2hn$. Multiply the first by $n$ and the second by $m$, and add: the $h$ terms cancel, and
$$\begin{aligned}c^2n+b^2m&=(m+n)d^2+mn(m+n)\\&=a\left(d^2+mn\right).\end{aligned}$$
The signed coordinate $h$ handles every position of the foot at once. $\square$

A memory aid: "a man and his dad put a bomb in the sink", $man+dad=bmb+cnc$, which is the same equation.

:::corollary cor-median | Length of a median | median-length formula
The median from $A$ has length $m_a$ with $m_a^2=\dfrac{2b^2+2c^2-a^2}{4}$.
:::

__Proof.__ Take $m=n=\tfrac a2$ in {{ref:thm-stewart}}: $\tfrac a2\left(b^2+c^2\right)=a\left(m_a^2+\tfrac{a^2}4\right)$. $\square$

{{item:c-median}}

{{item:ex-lehigh05}}

Stewart's theorem pairs naturally with the angle bisector theorem (G1.3.4), which gives $m$ and $n$ for a bisector, and with power of a point, which gives $mn$ when the cevian is extended to a circle.

### Practice

{{item:p-lehigh07}}

{{item:p-ahsme89}}

{{item:p-ahsme81}}

{{item:pp-stewart-ptolemy}}`
    },
    "G2.5.6": {
      body: String.raw`This section extends the chapter to areas. Two circles can be attached to a quadrilateral: a circle through its vertices (it is __cyclic__) or a circle touching its four sides (it is __tangential__). A __bicentric__ quadrilateral has both.

### Cyclic quadrilaterals: Brahmagupta's formula

Heron's formula gives a triangle's area from its sides. A quadrilateral is not determined by its sides (it can flex), but a cyclic one is, and its area has a formula of the same shape.

:::theorem thm-brahmagupta | Brahmagupta's formula | Brahmagupta's formula
A cyclic quadrilateral with sides $a$, $b$, $c$, $d$ and semiperimeter $s$ has area $K$ with
$$K^2=(s-a)(s-b)(s-c)(s-d).$$
:::

{{fig:brahmagupta-proof}}

__Proof.__ Let the sides be $AB=a$, $BC=b$, $CD=c$, $DA=d$. If both pairs of opposite sides are parallel, $ABCD$ is a rectangle, and the formula gives $K^2=a^2b^2$. Otherwise name the vertices so that lines $DA$ and $CB$ are not parallel and meet at $E$ beyond $A$ and $B$, so $a<c$ ({{ref:fig:brahmagupta-proof}}).

__Similar triangles.__ The exterior angle of the cyclic quadrilateral at $A$ equals the interior angle at $C$ (Section G2.3.2), so triangles $EAB$ and $ECD$ share the angle at $E$ and have $\angle EAB=\angle ECD$: they are similar, with $E\leftrightarrow E$, $A\leftrightarrow C$, $B\leftrightarrow D$, and ratio $r=\dfrac ac$. With $x=EA$ and $y=EB$, this says $x=r(y+b)$ and $y=r(x+d)$. Solving,
$$\begin{gathered}ED=x+d=\frac{c(ab+cd)}{c^2-a^2},\\EC=y+b=\frac{c(ad+bc)}{c^2-a^2}.\end{gathered}$$

__Heron.__ Then $ED+EC=\dfrac{c(a+c)(b+d)}{c^2-a^2}=\dfrac{c(b+d)}{c-a}$ and $ED-EC=\dfrac{c(a-c)(b-d)}{c^2-a^2}=\dfrac{c(d-b)}{c+a}$. The four factors of Heron's formula for triangle $ECD$ (in the form $16K^2=(p+q+r)(-p+q+r)(p-q+r)(p+q-r)$) become
$$\begin{gathered}\frac{c(b+c+d-a)}{c-a},\quad\frac{c(a+b+d-c)}{c-a},\\\frac{c(a+c+d-b)}{c+a},\quad\frac{c(a+b+c-d)}{c+a},\end{gathered}$$
and since $b+c+d-a=2(s-a)$ and so on, $[ECD]^2=\dfrac{c^4(s-a)(s-b)(s-c)(s-d)}{(c^2-a^2)^2}$.

__The area.__ Triangle $EAB$ is the smaller similar triangle, with area $r^2[ECD]$, so $K=[ECD]-[EAB]=(1-r^2)[ECD]=\dfrac{c^2-a^2}{c^2}[ECD]$, and squaring gives the formula. $\square$

Heron's formula is the case $d=0$, where the quadrilateral collapses to a triangle.

{{item:c-brahmagupta}}

__Enrichment, not used in this chapter.__ For a quadrilateral that is not cyclic, Bretschneider's formula subtracts a further term: $K^2=(s-a)(s-b)(s-c)(s-d)-abcd\cos^2\tfrac{A+C}2$. The term is zero exactly when $A+C=180^\circ$, so among all quadrilaterals with the same four sides, the cyclic one has the largest area. Chapter G2.7 proves the formula with the law of cosines and uses this consequence; no problem here needs it.

### Tangential quadrilaterals

:::recall | Pitot's theorem (G1.7.6)
A quadrilateral with an incircle has $AB+CD=BC+DA$: the four tangent lengths from the vertices each appear once on each side of the equation. Its area is $K=rs$, where $r$ is the inradius and $s$ the semiperimeter, by cutting it into four triangles from the incenter.
:::

### Bicentric quadrilaterals

If a quadrilateral is both cyclic and tangential, Pitot's theorem gives $a+c=b+d=s$, so $s-a=c$, $s-b=d$, $s-c=a$ and $s-d=b$, and Brahmagupta's formula becomes
$$K=\sqrt{abcd}.$$

{{item:ex-ahsme90}}

### Practice

{{item:p-bmt16}}

{{item:p-lehigh12b}}

{{item:p-aime25}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

Ptolemy's theorem relates the six lengths of a cyclic quadrilateral, $AC\cdot BD=AB\cdot CD+AD\cdot BC$ ({{ref:thm-ptolemy}}). The same auxiliary point proves the inequality for every convex quadrilateral and shows that equality forces a circle ({{ref:thm-ptolemy-ineq}}, {{ref:thm-ptolemy-converse}}). On an equilateral triangle's circumcircle it gives $PA=PB+PC$; in a regular polygon, equations among chords. The feet of the perpendiculars from a point of the circumcircle are collinear ({{ref:thm-simson}}). Stewart's theorem, $b^2m+c^2n=a(d^2+mn)$, gives any cevian from the sides ({{ref:thm-stewart}}), and a median in particular. Brahmagupta's formula gives a cyclic quadrilateral's area from its sides ({{ref:thm-brahmagupta}}).

### Signals to look for

- Four points on a circle and several lengths known: Ptolemy, after writing the points in order.
- Equal chords from one point, or a regular polygon: Ptolemy with repeated lengths.
- A point on the circumcircle of an equilateral triangle: $PA=PB+PC$.
- A segment from a vertex to the opposite side, with the sides known: Stewart.
- Four sides of a cyclic quadrilateral and an area: Brahmagupta; an incircle as well: $\sqrt{abcd}$.

### Where this goes next

Chapter G2.6 puts figures on coordinates, where a circle is an equation and power of a point becomes a number computed from it. Chapter G2.7 adds the laws of sines and cosines, which give Stewart's theorem a second proof and prove Bretschneider's formula.

### Reference cards

- [[ptolemys-theorem]] Ptolemy's theorem, its inequality and its converse.
- [[stewarts-theorem]] The length of a cevian from the sides and the pieces of its base.
- [[brahmaguptas-formula]] The area of a cyclic quadrilateral from its four sides.
- [[simson-line]] The feet of the perpendiculars from a point on the circumcircle are collinear.`
  },
  items: {
    "open-rect": {
      kind: "checkpoint",
      q: String.raw`$ABCD$ is a rectangle with $AB=CD=3$ and $BC=DA=4$. Compute $AB\cdot CD+AD\cdot BC-AC\cdot BD$.`,
      answer: "0",
      solution: String.raw`$AB\cdot CD+AD\cdot BC=9+16=25$, and both diagonals are $5$, so $AC\cdot BD=25$ ({{ref:fig:open-rect}}). The difference is $0$. In general a rectangle with sides $p$, $q$ gives $p^2+q^2=AC^2$: the Pythagorean theorem.

{{fig:open-rect}}`
    },
    "c-order": {
      kind: "checkpoint",
      q: String.raw`Points $P$, $Q$, $R$, $S$ lie on a circle in the order $P$, $R$, $Q$, $S$. Which equation does Ptolemy's theorem give?`,
      choices: [String.raw`$PQ\cdot RS=PR\cdot QS+PS\cdot QR$`, String.raw`$PR\cdot QS=PQ\cdot RS+PS\cdot QR$`, String.raw`$PS\cdot QR=PQ\cdot RS+PR\cdot QS$`],
      answer: "A",
      solution: String.raw`In the order $P$, $R$, $Q$, $S$ the sides are $PR$, $RQ$, $QS$, $SP$, and the diagonals are $PQ$ and $RS$ ({{ref:fig:c-order}}). The opposite pairs of sides are $PR$, $QS$ and $RQ$, $SP$.

{{fig:c-order}}`
    },
    "c-equilateral": {
      kind: "checkpoint",
      q: String.raw`Equilateral triangle $ABC$ is inscribed in a circle, and $P$ is on the arc $BC$ not containing $A$, with $PB=3$ and $PC=5$. Find $PA$.`,
      answer: "8",
      solution: String.raw`By the {{ref:cor-equilateral}}, $PA=PB+PC=8$ ({{ref:fig:c-equilateral}}). (The triangle then has side $7$: see {{ref:ex-smt13}} for how $PB$, $PC$ determine it.)

{{fig:c-equilateral}}`
    },
    "ex-smt13": {
      kind: "example", slug: "2013-smt-geometry-8",
      title: "A point on the arc of an equilateral triangle",
      solution: String.raw`__What signals the method.__ An equilateral triangle, and a point $P$ on its circumcircle: Ptolemy's theorem turns the three distances from $P$ into one equation ({{ref:fig:smt13}}).

{{fig:smt13}}

__Ptolemy.__ $P$ is on arc $AC$, so the order is $A$, $B$, $C$, $P$ and quadrilateral $ABCP$ is cyclic. {{ref:thm-ptolemy}} gives $BP\cdot AC=AB\cdot PC+BC\cdot AP$, and dividing by the side $6$, $BP=AP+PC$ (the {{ref:cor-equilateral}} with the letters changed).

__The sum $AP+PC$.__ We know the product, $AP\cdot PC=10$, and need the sum. The angle at $P$ is $\angle APC=180^\circ-\angle ABC=120^\circ$ (opposite angles of $ABCP$). Drop the perpendicular from $A$ to line $PC$; its foot $H$ is beyond $P$, and $\angle APH=60^\circ$, so $PH=\tfrac12AP$ and $AH=\tfrac{\sqrt3}2AP$. In right triangle $AHC$,
$$\begin{aligned}AC^2&=\left(PC+\tfrac12AP\right)^2+\tfrac34AP^2\\&=AP^2+AP\cdot PC+PC^2.\end{aligned}$$
So $36=AP^2+PC^2+10$, and $(AP+PC)^2=AP^2+PC^2+2\cdot10=26+20=46$.

Therefore $BP=AP+PC=\sqrt{46}$. (The identity $AC^2=AP^2+AP\cdot PC+PC^2$ for a $120^\circ$ angle reappears in Chapter G2.7 as a case of the law of cosines.)`
    },
    "p-ahsme57": {
      kind: "practice", slug: "1957-ahsme-48",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`$M$ is on arc $BC$, so $A$, $B$, $M$, $C$ are in order and {{ref:thm-ptolemy}} gives $AM\cdot BC=AB\cdot CM+AC\cdot BM$. The sides are equal, so $AM=BM+CM$ for every $M$ on the arc: choice (A). This is the {{ref:cor-equilateral}}.`
    },
    "p-amc04": {
      kind: "practice", slug: "2004-amc-10b-24",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`$AD$ bisects $\angle BAC$, so $D$ is the midpoint of arc $BC$ and $BD=CD$ (equal inscribed angles stand on equal chords) ({{ref:fig:p-amc04}}). The order is $A$, $B$, $D$, $C$, and {{ref:thm-ptolemy}} gives $AD\cdot BC=AB\cdot CD+AC\cdot BD=(7+8)\,CD$. So $\dfrac{AD}{CD}=\dfrac{15}{9}=\dfrac53$, choice (B).

{{fig:p-amc04}}`
    },
    "p-lehigh11": {
      kind: "practice", slug: "2011-lehigh-math-contest-38",
      answer: "3sqrt(2)", prompt: "Enter the length.",
      solution: String.raw`$AC$ is a diameter, so $\angle ABC=90^\circ$ and $AC=\sqrt{4^2+2^2}=2\sqrt5$. $BD$ bisects $\angle ABC$, so $D$ is the midpoint of arc $AC$: $AD=CD$, and triangle $ADC$ is a right isosceles triangle with hypotenuse $2\sqrt5$, so $AD=CD=\sqrt{10}$. With the order $A$, $B$, $C$, $D$, {{ref:thm-ptolemy}} gives $AC\cdot BD=AB\cdot CD+BC\cdot AD=6\sqrt{10}$, so $BD=\dfrac{6\sqrt{10}}{2\sqrt5}=3\sqrt2$.`
    },
    "p-mmaths18": {
      kind: "practice", slug: "2018-mmaths-individual-7",
      answer: "17", prompt: "Enter the perimeter.",
      solution: String.raw`__The equation.__ Let $AB=BC=CD=a$ and $DA=d$ ({{ref:fig:p-mmaths18}}). The diagonals span two equal arcs each, so $AC=BD=e$, and {{ref:thm-ptolemy}} gives $e^2=a\cdot a+d\cdot a=a(a+d)$. Such a quadrilateral exists whenever $d<3a$.

__The search.__ We need positive integers with $a(a+d)$ a perfect square and the perimeter $3a+d$ small. For $a=1,2,3$ the condition $d<3a$ leaves $a(a+d)\le3,\ 14,\ 33$, and none of the values in range is a square ($1+d\in\{2,3\}$; $2(2+d)\in\{6,\dots,14\}$ even and not $4$ or $16$; $3(3+d)\in\{12,15,\dots,33\}$). For $a=4$, $4(4+d)$ is a square for $d=5$ ($e=6$), giving perimeter $3\cdot4+5=17$. Any $a\ge5$ gives a perimeter of at least $16$, and $3a+d\le16$ would need $a=5$, $d=1$, where $5\cdot6=30$ is not a square. So the smallest perimeter is $17$.

{{fig:p-mmaths18}}`
    },
    "c-ineq": {
      kind: "checkpoint",
      q: String.raw`Can a convex quadrilateral have sides $AB=4$, $BC=5$, $CD=6$, $DA=7$ and diagonals $AC=BD=8$?`,
      choices: ["Yes", "No"],
      answer: "B",
      solution: String.raw`The {{ref:thm-ptolemy-ineq}} requires $AC\cdot BD\le AB\cdot CD+AD\cdot BC=24+35=59$, but $8\cdot8=64$.`
    },
    "ex-kite": {
      kind: "example",
      title: "A bound and the shape that reaches it",
      problem: String.raw`A convex quadrilateral $ABCD$ has $AB=AD=3$ and $CB=CD=4$, and can flex. What is the largest possible value of $AC\cdot BD$, and what is $BD$ then?`,
      solution: String.raw`__The bound.__ By the {{ref:thm-ptolemy-ineq}}, $AC\cdot BD\le AB\cdot CD+AD\cdot BC=12+12=24$.

__Reaching it.__ Equality needs a cyclic quadrilateral. The kite is symmetric about $AC$, so a circle through $A$, $B$, $C$, $D$ has its center on $AC$, and $AC$ is a diameter. Then $\angle ABC=90^\circ$, which happens when $AC=5$. So the bound $24$ is reached, by the kite with a right angle at $B$ ({{ref:fig:kite}}).

{{fig:kite}}

__The diagonal.__ Then $BD=\dfrac{24}{5}$. Check another way: $BD$ is twice the altitude from $B$ to the hypotenuse of the $3$–$4$–$5$ triangle $ABC$, which is $\tfrac{3\cdot4}5$.`
    },
    "pp-largest": {
      kind: "practice",
      problem: String.raw`$ABC$ is an equilateral triangle with side $7$, and $P$ is a point inside the angle $BAC$, on the other side of line $BC$ from $A$, with $PB+PC=8$. Find the largest possible value of $PA$.`,
      answer: "8",
      solution: String.raw`__The bound.__ $ABPC$ is a convex quadrilateral (segment $AP$ crosses $BC$), so the {{ref:thm-ptolemy-ineq}} gives $PA\cdot BC\le AB\cdot PC+AC\cdot PB$, that is, $PA\le PB+PC=8$ ({{ref:fig:pp-largest}}).

__Reaching it.__ Equality needs $P$ on arc $BC$ of the circumcircle, where $PA=PB+PC$ by the {{ref:cor-equilateral}}; so we need a point of the arc with $PA=8$. As $P$ moves along the arc from $B$ to its midpoint, $PA$ grows from $AB=7$ to the diameter $\tfrac{14}{\sqrt3}\approx8.08$, so it passes $8$. At that point $PB+PC=PA=8$, and the largest value is $8$.

{{fig:pp-largest}}`
    },
    "p-own-right": {
      kind: "practice",
      title: "Farthest from the right angle",
      answer: "7sqrt(2)/2",
      problem: String.raw`Triangle $ABC$ has a right angle at $C$, and $CA=CB$. A point $P$ inside angle $ACB$, on the other side of line $AB$ from $C$, has $PA=3$ and $PB=4$. The size of the triangle is not given. Find the largest possible value of $PC$.`,
      solution: String.raw`The quadrilateral $CAPB$ is convex, with diagonals $CP$ and $AB$. Let $CA=CB=s$, so $AB=s\sqrt2$. By {{ref:thm-ptolemy-ineq}}
$$PC\cdot s\sqrt2\le PA\cdot s+PB\cdot s=7s,$$
and the unknown $s$ cancels: $PC\le\frac7{\sqrt2}=\frac{7\sqrt2}2$.

Equality holds when $CAPB$ is cyclic. Then $\angle APB=180^\circ-90^\circ=90^\circ$, so $AB=5$. Such a figure exists: draw the $3$-$4$-$5$ right triangle $APB$ and, on the other side of $AB$, the isosceles right triangle on the same hypotenuse. So the largest value is $\frac{7\sqrt2}2$.`
    },
    "pp-amgm": {
      kind: "practice",
      problem: String.raw`The sides of a convex quadrilateral satisfy $AB^2+BC^2+CD^2+DA^2=50$. Find the largest possible value of $AC\cdot BD$.`,
      answer: "25",
      solution: String.raw`By the {{ref:thm-ptolemy-ineq}} and AM–GM, $AC\cdot BD\le AB\cdot CD+AD\cdot BC\le\tfrac12\left(AB^2+CD^2\right)+\tfrac12\left(AD^2+BC^2\right)=25$ ({{ref:fig:pp-amgm}}). Both steps are equalities for a square ($AB=CD$, $AD=BC$, cyclic) with side $\tfrac5{\sqrt2}$, whose diagonals are $5$. So the largest value is $25$.

{{fig:pp-amgm}}`
    },
    "c-converse": {
      kind: "checkpoint",
      q: String.raw`A rhombus has side $5$ and diagonals $6$ and $8$. Is it cyclic?`,
      choices: ["Yes", "No"],
      answer: "B",
      solution: String.raw`$AC\cdot BD=48$, but $AB\cdot CD+AD\cdot BC=25+25=50$ ({{ref:fig:c-converse}}). The equality of the {{ref:thm-ptolemy-converse}} fails, and by {{ref:thm-ptolemy}} a cyclic quadrilateral would satisfy it. (Directly: a cyclic parallelogram is a rectangle, and this rhombus has unequal diagonals.)

{{fig:c-converse}}`
    },
    "ex-pompeiu": {
      kind: "example",
      title: "When the distances add",
      problem: String.raw`$ABC$ is equilateral, and $P$ is a point inside the angle $BAC$ on the other side of line $BC$ from $A$. Prove that $PA\le PB+PC$, with equality exactly when $P$ is on the circumcircle of $ABC$.`,
      solution: String.raw`__The quadrilateral.__ $P$ is inside the angle $BAC$ and across $BC$ from $A$, so segment $AP$ crosses segment $BC$: $ABPC$ is a convex quadrilateral with diagonals $AP$ and $BC$ ({{ref:fig:pompeiu}}).

{{fig:pompeiu}}

__The inequality.__ The {{ref:thm-ptolemy-ineq}} gives $PA\cdot BC\le AB\cdot PC+AC\cdot PB$. The three sides are equal, so $PA\le PB+PC$.

__Equality.__ If $P$ is on the circumcircle (on arc $BC$), the {{ref:cor-equilateral}} gives equality. Conversely, if $PA=PB+PC$, then $PA\cdot BC=AB\cdot PC+AC\cdot PB$: Ptolemy's equality holds for the convex quadrilateral $ABPC$, and the {{ref:thm-ptolemy-converse}} puts $P$ on the circle through $A$, $B$, $C$.

__Why it matters.__ The converse turns a statement about lengths, $PA=PB+PC$, into a circle, after which every angle fact of Chapter G2.3 is available.`
    },
    "pp-converse-bisect": {
      kind: "practice", proof: true,
      problem: String.raw`In convex quadrilateral $ABCD$, $AB=AD$ and $AC\cdot BD=AB\,(BC+CD)$. Prove that $AC$ bisects $\angle BCD$.`,
      solution: String.raw`Since $AB=AD$, the given equation says $AC\cdot BD=AB\cdot CD+AD\cdot BC$, so by the {{ref:thm-ptolemy-converse}} $ABCD$ is cyclic ({{ref:fig:pp-converse-bisect}}). In its circumcircle the chords $AB$ and $AD$ are equal, so the inscribed angles on them from $C$ are equal: $\angle ACB=\angle ACD$. So $AC$ bisects $\angle BCD$.

{{fig:pp-converse-bisect}}`
    },
    "p-hmmt01": {
      kind: "practice",
      hints: [
        String.raw`What do the equal angles $\angle EAC$ and $\angle EBC$ say about $A$, $B$, $E$, $C$?`
      ], slug: "2001-hmmt-february-geometry-8",
      answer: "17", prompt: "Enter the length.",
      solution: String.raw`__A circle.__ $A$ and $B$ see segment $EC$ under equal angles, $\angle EAC=\angle EBC$ ({{ref:fig:p-hmmt01}}). They are on the same side of line $EC$: segment $AE$ crosses segment $BC$ at $D$, so $ABEC$ is a convex quadrilateral, and $A$, $B$ lie on the same side of its side $EC$. By the equal-angle test, $A$, $B$, $E$, $C$ are concyclic: $E$ is on the circumcircle of the equilateral triangle, on arc $BC$.

__Ptolemy.__ By the {{ref:cor-equilateral}}, $AE=BE+CE=5+12=17$.

{{fig:p-hmmt01}}`
    },
    "p-mmaths16": {
      kind: "practice", slug: "2016-mmaths-individual-11",
      answer: "36/7", prompt: "Enter the sum.",
      solution: String.raw`__A hidden circle.__ The bisector of $\angle A$ meets the circumcircle of $ABD$ again at the midpoint $C'$ of arc $BD$, and $C'B=C'D$ ({{ref:fig:p-mmaths16}}). The point $C$ is on the same bisector and also has $CB=CD$, so it is on the perpendicular bisector of $BD$. That perpendicular bisector meets the angle bisector in only one point, unless the two lines coincide, which happens exactly when $AB=AD$. Since $AB\ne AD$, $C=C'$, and $ABCD$ is cyclic. (This is the lemma behind 2007 HMMT February Geometry 8, a Challenge Problem of Chapter G2.3.)

__Ptolemy.__ {{ref:thm-ptolemy}} gives $AC\cdot BD=AB\cdot CD+AD\cdot BC=7(AB+AD)$, so $AB+AD=\dfrac{36}{7}$.

{{fig:p-mmaths16}}`
    },
    "ex-pentagon": {
      kind: "example",
      title: "The diagonal of a regular pentagon",
      problem: String.raw`A regular pentagon has side $1$. Find the length of its diagonals.`,
      solution: String.raw`__Choose four vertices.__ In the regular pentagon $ABCDE$ every diagonal spans two sides, so all five diagonals have the same length $x$. The quadrilateral $ABCD$ is cyclic, with sides $AB=BC=CD=1$ and $DA=x$ (a diagonal of the pentagon), and diagonals $AC=BD=x$ ({{ref:fig:pentagon}}).

{{fig:pentagon}}

__Ptolemy.__ $AC\cdot BD=AB\cdot CD+AD\cdot BC$ gives $x^2=1+x$, so $x=\dfrac{1+\sqrt5}2$, the positive root.

__The number.__ This is the golden ratio $\varphi\approx1.618$. The same quadrilateral in a regular heptagon gives the relation in {{ref:p-lehigh18}}.`
    },
    "c-pentagon": {
      kind: "checkpoint",
      q: String.raw`A regular pentagon has diagonals of length $2$. Find its side.`,
      answer: "sqrt(5)-1",
      solution: String.raw`By {{ref:ex-pentagon}}, diagonal $=\varphi\cdot$side, so the side is $\dfrac{2}{\varphi}=\dfrac{4}{1+\sqrt5}=\sqrt5-1$ ({{ref:fig:c-pentagon}}).

{{fig:c-pentagon}}`
    },
    "c-simson": {
      kind: "checkpoint",
      q: String.raw`$P$ is the point of the circumcircle of triangle $ABC$ diametrically opposite $A$. Where are the feet of the perpendiculars from $P$ to lines $AB$ and $AC$?`,
      choices: [String.raw`At $B$ and $C$`, "At the midpoints of AB and AC", "Outside the segments AB and AC"],
      answer: "A",
      solution: String.raw`$AP$ is a diameter, so $\angle ABP=\angle ACP=90^\circ$: the feet are $B$ and $C$ ({{ref:fig:c-simson}}). The Simson line of $P$ is then line $BC$, and the third foot is on it, as the {{ref:thm-simson}} says.

{{fig:c-simson}}`
    },
    "p-lehigh18": {
      kind: "practice",
      hints: [
        String.raw`What are the three chord lengths from $A_1$? Which quadrilateral of the polygon involves all three?`
      ], slug: "2018-lehigh-math-contest-37",
      answer: "7", prompt: "Enter $n$.",
      solution: String.raw`Write $a=A_1A_2$, $b=A_1A_3$, $c=A_1A_4$; every chord spanning one, two or three sides has length $a$, $b$ or $c$ ({{ref:fig:p-lehigh18}}). Apply {{ref:thm-ptolemy}} to the cyclic quadrilateral $A_1A_3A_4A_5$ (this needs $n\ge5$): its sides are $A_1A_3=b$, $A_3A_4=a$, $A_4A_5=a$, $A_5A_1$, and its diagonals $A_1A_4=c$, $A_3A_5=b$. So
$$bc=ab+a\cdot A_1A_5.$$
The given condition, multiplied by $abc$, is $bc=ac+ab$. Comparing, it holds exactly when $A_1A_5=c=A_1A_4$, that is, when $A_4$ and $A_5$ are mirror images in the diameter through $A_1$: three steps one way equal four steps the other, so $n=3+4=7$. ($n=4$ fails, since then $c=a$ and the condition would make $\tfrac1b=0$.)

{{fig:p-lehigh18}}`
    },
    "pp-square": {
      kind: "practice", proof: true,
      problem: String.raw`$P$ is a point on the minor arc $AB$ of the circumcircle of square $ABCD$. Prove that $PC+PD=\left(1+\sqrt2\right)(PA+PB)$.`,
      solution: String.raw`Let the side be $s$, so the diagonals are $s\sqrt2$ ({{ref:fig:pp-square}}). The order around the circle is $A$, $P$, $B$, $C$, $D$.

- Quadrilateral $APBC$: {{ref:thm-ptolemy}} gives $PC\cdot AB=PA\cdot BC+PB\cdot AC$, so $PC=PA+\sqrt2\,PB$.
- Quadrilateral $APBD$: it gives $PD\cdot AB=PA\cdot BD+PB\cdot AD$, so $PD=\sqrt2\,PA+PB$.

Adding, $PC+PD=(1+\sqrt2)PA+(1+\sqrt2)PB$.

{{fig:pp-square}}`
    },
    "pp-simson-parallel": {
      kind: "practice", proof: true,
      problem: String.raw`In the configuration of {{ref:fig:simson}}, the line $PD$ meets the circumcircle again at $Q$. Prove that $AQ$ is parallel to the Simson line $DE$.`,
      solution: String.raw`__At $D$.__ $P$, $D$, $E$, $C$ lie on the circle with diameter $PC$, and $D$, $C$ are on opposite sides of line $PE$, so $\angle PDE+\angle PCE=180^\circ$. $D$ lies between $P$ and $Q$, so $\angle EDQ=180^\circ-\angle PDE=\angle PCE=\angle PCA$.

__At $Q$.__ In the circumcircle, $\angle PQA=\angle PCA$: inscribed angles on arc $PA$, with $Q$ and $C$ on the same side of $PA$. Ray $QP$ is ray $QD$, so $\angle DQA=\angle PCA$.

__Parallel.__ So $\angle EDQ=\angle AQD$. The points $E$ and $A$ are on opposite sides of line $PQ$, so these are alternate angles for the lines $DE$ and $QA$ cut by $PQ$, and $DE\parallel QA$.`
    },
    "c-median": {
      kind: "checkpoint",
      q: String.raw`Find the length of the median to the hypotenuse of a right triangle with legs $6$ and $8$.`,
      answer: "5",
      solution: String.raw`By the {{ref:cor-median}}, $m^2=\dfrac{2\cdot36+2\cdot64-100}{4}=25$, so $m=5$: half the hypotenuse, as it must be (the midpoint of the hypotenuse is the circumcenter) ({{ref:fig:c-median}}).

{{fig:c-median}}`
    },
    "ex-lehigh05": {
      kind: "example", slug: "2005-lehigh-math-contest-31",
      title: "A cevian from three sides",
      solution: String.raw`__Recognizing the data.__ A segment from a vertex to the opposite side, with the two sides from that vertex and the two pieces of the opposite side known: exactly the data of {{ref:thm-stewart}} ({{ref:fig:lehigh05}}).

{{fig:lehigh05}}

__Matching the letters.__ The cevian is $CD$, from $C$ to side $AB$. In the theorem's letters the vertex is $C$, the side is $AB=4$, and its pieces are $AD=1$, $DB=3$. Each side from $C$ is multiplied by the piece __not__ next to it: $CA^2\cdot DB+CB^2\cdot AD=AB\left(CD^2+AD\cdot DB\right)$.

__The computation.__ $36\cdot3+25\cdot1=4\left(CD^2+3\right)$, so $133=4CD^2+12$, $CD^2=\tfrac{121}4$ and $CD=\tfrac{11}2$.`
    },
    "p-lehigh07": {
      kind: "practice", slug: "2007-lehigh-math-contest-35",
      answer: "9", prompt: "Enter the length.",
      solution: String.raw`$BC=BD+DC=9$ ({{ref:fig:p-lehigh07}}). {{ref:thm-stewart}} with vertex $A$, $m=BD=8$, $n=DC=1$: $AC^2\cdot8+AB^2\cdot1=9\left(AD^2+8\right)$, that is, $72+AB^2=153$, so $AB=9$.

{{fig:p-lehigh07}}`
    },
    "p-ahsme89": {
      kind: "practice", slug: "1989-ahsme-15",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let $AD=x$ and $DC=9-x$. {{ref:thm-stewart}} for the cevian $BD$: $BA^2\cdot DC+BC^2\cdot AD=AC\left(BD^2+AD\cdot DC\right)$, so $25(9-x)+49x=9\left(25+x(9-x)\right)$. This simplifies to $9x^2-57x=0$, so $x=\tfrac{19}3$ and $DC=\tfrac83$: the ratio is $19:8$, choice (E). (Alternatively: triangle $ABD$ is isosceles, and the foot of the altitude from $B$ is the midpoint of $AD$.)`
    },
    "p-ahsme81": {
      kind: "practice",
      hints: [
        String.raw`In what ratio does each bisector cut the opposite side? Which theorem gives the length of a cevian from such a ratio?`
      ], slug: "1981-ahsme-25",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`__Bisectors.__ $AD$ bisects $\angle BAE$, so $\dfrac{AB}{AE}=\dfrac{BD}{DE}=\dfrac23$; $AE$ bisects $\angle DAC$, so $\dfrac{AD}{AC}=\dfrac{DE}{EC}=\dfrac12$. Write $AB=2u$, $AE=3u$, $AD=v$, $AC=2v$.

__Stewart twice.__ In triangle $ABE$ with cevian $AD$: $4u^2\cdot3+9u^2\cdot2=5(v^2+6)$, so $6u^2=v^2+6$. In triangle $ADC$ with cevian $AE$: $v^2\cdot6+4v^2\cdot3=9(9u^2+18)$, so $2v^2=9u^2+18$. Then $v^2=6u^2-6$ gives $12u^2-12=9u^2+18$, so $u^2=10$.

__The sides.__ $AB=2\sqrt{10}\approx6.3$, $BC=11$ and $AC=2v=2\sqrt{54}=6\sqrt6\approx14.7$. The shortest is $2\sqrt{10}$, choice (A).`
    },
    "pp-stewart-ptolemy": {
      kind: "practice", proof: true,
      problem: String.raw`Prove Stewart's theorem from Ptolemy's theorem and power of a point: extend the cevian $AD$ of triangle $ABC$ to meet the circumcircle again at $E$.`,
      solution: String.raw`With the letters of {{ref:thm-stewart}}: power of a point at $D$ gives $DE=\dfrac{mn}{d}$, so $AE=d+\dfrac{mn}d$ ({{ref:fig:pp-stewart-ptolemy}}). Triangles $ABD$ and $CED$ are similar ($\angle ADB=\angle CDE$ vertical; $\angle BAD=\angle BAE=\angle BCE=\angle DCE$ on arc $BE$), so $\dfrac{CE}{AB}=\dfrac{DE}{BD}$ and $CE=\dfrac{c\cdot mn/d}{m}=\dfrac{cn}d$. Likewise triangles $ACD$ and $BED$ are similar, and $BE=\dfrac{bm}d$. The order around the circle is $A$, $B$, $E$, $C$, and {{ref:thm-ptolemy}} gives $AE\cdot BC=AB\cdot CE+AC\cdot BE$:
$$\left(d+\frac{mn}d\right)a=\frac{c^2n}d+\frac{b^2m}d.$$
Multiplying by $d$: $a\left(d^2+mn\right)=b^2m+c^2n$.

{{fig:pp-stewart-ptolemy}}`
    },
    "c-brahmagupta": {
      kind: "checkpoint",
      q: String.raw`A cyclic quadrilateral has sides $2$, $3$, $4$, $5$ in some order. Find its area.`,
      answer: "2sqrt(30)",
      solution: String.raw`$s=7$, and by {{ref:thm-brahmagupta}} $K^2=5\cdot4\cdot3\cdot2=120$, so $K=2\sqrt{30}$ ({{ref:fig:c-brahmagupta}}). The order of the sides does not matter.

{{fig:c-brahmagupta}}`
    },
    "ex-ahsme90": {
      kind: "example", slug: "1990-ahsme-28",
      title: "Tangent lengths in a bicentric quadrilateral",
      solution: String.raw`__The tangent lengths.__ Let the incircle have center $I$ and radius $r$, and let $p$, $q$, $u$, $v$ be the tangent lengths from the four vertices, in order, so the sides are $p+q=70$, $q+u=90$, $u+v=130$, $v+p=110$ (Pitot's theorem holds: $70+130=90+110$). These four equations have a free parameter, so the incircle alone does not fix the answer: we need the circle through the vertices.

{{fig:bicentric}}

__The cyclic condition.__ $IA$ bisects the angle at $A$ ({{ref:fig:bicentric}}), so the right triangle formed by $I$, $A$ and a point of tangency has legs $r$ and $p$ and an angle $\tfrac12\angle A$ at $A$. The same holds at the opposite vertex with $u$ and $\tfrac12\angle C$. The quadrilateral is cyclic, so $\tfrac12\angle A+\tfrac12\angle C=90^\circ$: the angle at $I$ in one triangle equals the angle at the vertex in the other, and the two right triangles are similar, with $\dfrac pr=\dfrac ru$. So $pu=r^2$, and likewise $qv=r^2$, giving $pu=qv$.

__Solving.__ With $p=t$: $q=70-t$, $u=20+t$, $v=110-t$. Then $t(20+t)=(70-t)(110-t)$ gives $200t=7{,}700$, $t=38.5$. The side of length $130$ is cut into $u=58.5$ and $v=71.5$, and $|x-y|=13$, choice (B).`
    },
    "p-bmt16": {
      kind: "practice", slug: "2016-bmt-geometry-2",
      answer: "42", prompt: "Enter the area.",
      solution: String.raw`$s=13$, and {{ref:thm-brahmagupta}} gives $K^2=7\cdot6\cdot6\cdot7$, so $K=42$ ({{ref:fig:p-bmt16}}). (Directly: the kite is symmetric about $AC$, which is then a diameter, so the angle at $B$ is right and $K=2\cdot\tfrac12\cdot6\cdot7$.)

{{fig:p-bmt16}}`
    },
    "p-lehigh12b": {
      kind: "practice", slug: "2012-lehigh-math-contest-13",
      answer: "7", prompt: "Enter the length.",
      solution: String.raw`By Pitot's theorem, $AB+CD=BC+DA$, so $DA=4+8-5=7$ ({{ref:fig:p-lehigh12b}}).

{{fig:p-lehigh12b}}`
    },
    "p-aime25": {
      kind: "practice", slug: "2025-aime-i-6",
      answer: "504", prompt: "Enter the value.",
      solution: String.raw`Here $r$ and $s$ are the two bases, and the inradius is $3$ ({{ref:fig:p-aime25}}). The area of a tangential quadrilateral is the inradius times the semiperimeter, so the semiperimeter is $\tfrac{72}3=24$ and the perimeter is $48$. Let each leg be $\ell$. Pitot's theorem gives $r+s=2\ell$, so the perimeter is $4\ell=48$: $\ell=12$ and $r+s=24$. The height is the diameter $6$, so each leg has horizontal projection $\sqrt{144-36}=6\sqrt3$, and $|r-s|=12\sqrt3$. Then $r^2+s^2=\tfrac12\left((r+s)^2+(r-s)^2\right)=\tfrac12(576+432)=504$.

{{fig:p-aime25}}`
    },
    "r-ptolemy": {
      kind: "practice",
      problem: String.raw`A cyclic quadrilateral $ABCD$ has $AB=3$, $BC=4$, $CD=5$ and $DA=6$. Find $AC\cdot BD$.`,
      answer: "39",
      solution: String.raw`By {{ref:thm-ptolemy}}, $AC\cdot BD=AB\cdot CD+AD\cdot BC=15+24=39$, whatever the individual diagonals are ({{ref:fig:r-ptolemy}}).

{{fig:r-ptolemy}}`
    },
    "r-median": {
      kind: "practice",
      problem: String.raw`A triangle has sides $5$, $6$, $7$. Find the length of the median to the side of length $6$.`,
      answer: "2sqrt(7)",
      solution: String.raw`By the {{ref:cor-median}}, $m^2=\dfrac{2\cdot25+2\cdot49-36}{4}=28$, so $m=2\sqrt7$ ({{ref:fig:r-median}}).

{{fig:r-median}}`
    },
    "r-lehigh12": {
      kind: "practice", slug: "2012-lehigh-math-contest-35",
      answer: "sqrt(95)", prompt: "Enter the length.",
      solution: String.raw`$C$ is the midpoint of $BD$, so $AC$ is a median of triangle $ABD$, with $BD=8$ ({{ref:fig:r-lehigh12}}). The {{ref:cor-median}} gives $36=\dfrac{2\cdot9+2\,AD^2-64}{4}$, so $AD^2=95$ and $AD=\sqrt{95}$.

{{fig:r-lehigh12}}`
    },
    "r-pitot": {
      kind: "practice",
      problem: String.raw`A quadrilateral with an incircle of radius $2$ has sides $5$, $6$, $8$ and a fourth side. Find its area, given that the sides $5$ and $8$ are opposite.`,
      answer: "26",
      solution: String.raw`Pitot's theorem: the fourth side is $5+8-6=7$, so $s=13$ and $K=rs=26$ ({{ref:fig:r-pitot}}).

{{fig:r-pitot}}`
    },
    "r-converse": {
      kind: "practice",
      problem: String.raw`A convex quadrilateral has $AB=7$, $BC=24$, $CD=20$, $DA=15$ and $AC=25$. For which length $BD$ is it cyclic?`,
      answer: "20",
      solution: String.raw`If it is cyclic, {{ref:thm-ptolemy}} forces $BD=\dfrac{AB\cdot CD+AD\cdot BC}{AC}=\dfrac{140+360}{25}=20$ ({{ref:fig:r-converse}}). Conversely, with $BD=20$ the equality holds, and the {{ref:thm-ptolemy-converse}} makes it cyclic. (Indeed $7^2+24^2=25^2=20^2+15^2$, so triangles $ABC$ and $ACD$ have right angles at $B$ and $D$, and $AC$ is a diameter.)

{{fig:r-converse}}`
    },
    "r-isosceles": {
      kind: "practice", proof: true,
      problem: String.raw`$ABC$ is isosceles with $AB=AC$, and $P$ is a point of arc $BC$ of its circumcircle not containing $A$. Prove that $\dfrac{PB+PC}{PA}=\dfrac{BC}{AB}$.`,
      solution: String.raw`The order is $A$, $B$, $P$, $C$, and {{ref:thm-ptolemy}} gives $PA\cdot BC=AB\cdot PC+AC\cdot PB=AB(PB+PC)$ ({{ref:fig:r-isosceles}}). Divide by $PA\cdot AB$.

{{fig:r-isosceles}}`
    },
    "r-lehigh16": {
      kind: "practice", slug: "2016-lehigh-math-contest-36",
      answer: "163/2", prompt: "Enter the value.",
      solution: String.raw`For $P$ on $BC$ with $BP=t$, $PC=4-t$, {{ref:thm-stewart}} gives $36(4-t)+25t=4\left(AP^2+t(4-t)\right)$, so $AP^2=36-\tfrac{11}4t-t(4-t)=36-\tfrac{27}4t+t^2$ ({{ref:fig:r-lehigh16}}). Summing over $t=1,2,3$: $108-\tfrac{27}4\cdot6+14=\tfrac{163}2$.

{{fig:r-lehigh16}}`
    },
    "r-ahsme88": {
      kind: "practice", slug: "1988-ahsme-24",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let the legs be $\ell$ ({{ref:fig:r-ahsme88}}). A base angle with sine $0.8$ makes the height $0.8\ell$ and each leg's horizontal projection $0.6\ell$, so the shorter base is $16-1.2\ell$. Pitot's theorem: $2\ell=16+16-1.2\ell$, so $\ell=10$. The height is $8$, the bases are $16$ and $4$, and the area is $\tfrac{16+4}2\cdot8=80$, choice (C).

{{fig:r-ahsme88}}`
    },
    "r-chmmc14": {
      kind: "practice", slug: "2014-chmmc-individual-14",
      answer: "sqrt(19)", prompt: "Enter the area.",
      solution: String.raw`Let the roots be $a$, $b$, $c$, $d$, so $f(x)=x^4-10x^3+34x^2-45x+19=(x-a)(x-b)(x-c)(x-d)$. Their sum is $10$, so $s=5$, and {{ref:thm-brahmagupta}} gives $K^2=(5-a)(5-b)(5-c)(5-d)=f(5)=625-1{,}250+850-225+19=19$. So $K=\sqrt{19}$. (The four roots are real and positive, and each is less than the sum of the others, so the quadrilateral exists.)`
    },
    "r-amc13": {
      kind: "practice", slug: "2013-amc-10b-23",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`__Lengths.__ The $13$–$14$–$15$ triangle has altitude $AD=12$, with $BD=5$, $DC=9$ ({{ref:fig:r-amc13}}).

__A circle.__ $\angle ADB=\angle AFB=90^\circ$, so $A$, $B$, $D$, $F$ lie on the circle with diameter $AB$. In right triangle $ADC$, $DE\perp AC$ makes $\angle ADE=\angle ACD$. So $\angle ABF=\angle ADF=\angle ACB$ (inscribed angles on arc $AF$), and right triangles $AFB$ and $ADC$ are similar: $AF=\dfrac{13\cdot12}{15}=\dfrac{52}5$ and $BF=\dfrac{13\cdot9}{15}=\dfrac{39}5$.

__Ptolemy.__ The order on the circle is $A$, $F$, $D$, $B$, so $AD\cdot FB=AF\cdot DB+FD\cdot AB$: $12\cdot\tfrac{39}5=\tfrac{52}5\cdot5+13\,DF$, giving $DF=\tfrac{16}5$ and $m+n=21$, choice (B).

{{fig:r-amc13}}`
    },
    "r-ahsme80": {
      kind: "practice", slug: "1980-ahsme-23",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`Let the hypotenuse be $h$ and the legs $p$, $q$, with $p^2+q^2=h^2$ ({{ref:fig:r-ahsme80}}). The trisection points cut the hypotenuse into thirds, and {{ref:thm-stewart}} for each cevian gives $d_1^2=\tfrac{2p^2+q^2}3-\tfrac{2h^2}9$ and $d_2^2=\tfrac{p^2+2q^2}3-\tfrac{2h^2}9$. Adding, $d_1^2+d_2^2=h^2-\tfrac49h^2=\tfrac59h^2$. Here $d_1^2+d_2^2=\sin^2x+\cos^2x=1$, so $h=\tfrac3{\sqrt5}=\tfrac{3\sqrt5}5$, choice (C).

{{fig:r-ahsme80}}`
    },
    "r-lehigh09": {
      kind: "practice",
      hints: [
        String.raw`Both right angles stand on $BD$. What does that make $BD$, and which integer right triangles have hypotenuse $25$?`
      ], slug: "2009-lehigh-math-contest-39",
      answer: "20,24,25", prompt: "Enter the values, separated by commas.",
      solution: String.raw`The right angles at $A$ and $C$ stand on $BD$, so $ABCD$ is cyclic with diameter $BD=25$, and each of triangles $ABD$, $CBD$ is a right triangle with integer legs and hypotenuse $25$: legs $\{7,24\}$ or $\{15,20\}$ ({{ref:fig:r-lehigh09}}). {{ref:thm-ptolemy}} gives $25\,AC=AB\cdot CD+AD\cdot BC$. With $(AB,AD)$ and $(CB,CD)$ chosen from these pairs, the values of $AB\cdot CD+AD\cdot BC$ are $2\cdot7\cdot24=336$, $7^2+24^2=625$, $2\cdot15\cdot20=600$, $15^2+20^2=625$, and, mixing the pairs, $7\cdot20+24\cdot15=500$ or $7\cdot15+24\cdot20=585$. Dividing by $25$, the integer values are $AC=20$, $24$, $25$.

{{fig:r-lehigh09}}`
    },
    "ch-amc14": {
      kind: "practice",
      hints: [
        String.raw`Equal chords span equal arcs. How many different diagonal lengths are there, and which quadrilaterals relate them?`
      ], slug: "2014-amc-12b-24",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`__Equal diagonals.__ Equal chords span equal arcs, so $AC$ (arcs $AB+BC$), $BD$ (arcs $BC+CD$) and $CE$ (arcs $CD+DE$) are equal; call them $x$ ({{ref:fig:ch-amc14}}). Let $y=AD$ and $z=BE$.

__Three Ptolemy equations.__ $ABCD$: $x^2=3\cdot3+10y$. $BCDE$: $x\cdot x=10\cdot10+3z$. $ACDE$ (sides $AC=x$, $CD=3$, $DE=10$, $EA=14$; diagonals $AD=y$, $CE=x$): $xy=10x+3\cdot14$.

__Solving.__ From the first, $y=\tfrac{x^2-9}{10}$; substituting in the third, $x(x^2-9)=100x+420$, so $x^3-109x-420=0=(x-12)(x^2+12x+35)$, and $x=12$. Then $y=\tfrac{135}{10}=\tfrac{27}2$ and $z=\tfrac{144-100}3=\tfrac{44}3$.

__The sum.__ $3x+y+z=36+\tfrac{27}2+\tfrac{44}3=\tfrac{385}6$, so $m+n=391$, choice (D).

{{fig:ch-amc14}}`
    },
    "ch-aime91": {
      kind: "practice",
      hints: [
        String.raw`Chords spanning the same number of sides are equal. How many different diagonals from $A$ are there, and which quadrilaterals relate them?`
      ], slug: "1991-aime-14",
      answer: "384", prompt: "Enter the sum.",
      solution: String.raw`__Name the chords.__ Let the hexagon be $ABCDEF$ with $AB=31$ and the other sides $81$ ({{ref:fig:ch-aime91}}). Chords spanning two sides of length $81$ are equal: $BD=CE=DF=AE=y$. Chords spanning three sides of length $81$ are equal: $AD=BE=CF=z$. Let $x=AC$.

__Three Ptolemy equations.__
- $ADEF$ (sides $z$, $81$, $81$, $81$; diagonals $AE=DF=y$): $y^2=81z+81^2$.
- $ACDE$ (sides $x$, $81$, $81$, $y$; diagonals $AD=z$, $CE=y$): $zy=81y+81x$.
- $ABCD$ (sides $31$, $81$, $81$, $z$; diagonals $AC=x$, $BD=y$): $xy=31\cdot81+81z$.

__Solving.__ The first gives $z=\tfrac{y^2}{81}-81$, the second $x=\tfrac{zy}{81}-y=\tfrac{y^3}{81^2}-2y$. Substituting in the third: $\tfrac{y^4}{81^2}-2y^2=2511+y^2-6561$, so $y^4-19683y^2+26572050=0$ and $y^2=18225$ or $1458$. The second gives $z=18-81<0$, so $y=135$, $z=144$ and $x=375-270=105$.

Adding, $AC+AD+AE=105+144+135=384$.

{{fig:ch-aime91}}`
    },
    "ch-gmy23": {
      kind: "practice",
      hints: [
        String.raw`$D$ and $E$ are arc midpoints, so $BD=CD$ and $AE=CE$. Which lengths are still missing, and which relations among chords could give them?`
      ], slug: "2023-girls-in-math-at-yale-individual-9",
      answer: "512", prompt: "Enter the product.",
      solution: String.raw`__Equal sides.__ $D$ is the midpoint of arc $BC$ and $E$ of arc $CA$, so $BD=CD$ and $AE=CE$ ({{ref:fig:ch-gmy23}}). The product is $AB\cdot AE\cdot EC\cdot CD\cdot DB=4\cdot AE^2\cdot BD^2$.

__$BD$.__ Let $AD$ meet $BC$ at $L$: the angle bisector theorem gives $BL=2$, $LC=3$, and {{ref:thm-stewart}} gives $AL^2=\tfrac{16\cdot3+36\cdot2}{5}-6=18$. Power of $L$: $LD=\tfrac{BL\cdot LC}{AL}=\tfrac{6}{3\sqrt2}=\sqrt2$, so $AD=4\sqrt2$. {{ref:thm-ptolemy}} for $ABDC$: $AD\cdot BC=AB\cdot CD+AC\cdot BD=10\,BD$, so $BD=2\sqrt2$.

__$AE$.__ Let $BE$ meet $AC$ at $M$: $AM=\tfrac83$, $MC=\tfrac{10}3$, Stewart gives $BM^2=\tfrac{16\cdot\frac{10}3+25\cdot\frac83}{6}-\tfrac{80}9=\tfrac{100}9$, and power of $M$ gives $ME=\tfrac{80/9}{10/3}=\tfrac83$, so $BE=6$. Ptolemy for $ABCE$: $BE\cdot AC=AB\cdot CE+BC\cdot AE=9\,AE$, so $AE=4$.

The product is $4\cdot16\cdot8=512$.

{{fig:ch-gmy23}}`
    },
    "ch-aime03": {
      kind: "practice",
      hints: [
        String.raw`Look at the cevian $DB$ of triangle $ACD$. What can you say about $AD^2-BD^2$?`
      ], slug: "2003-aime-i-7",
      answer: "380", prompt: "Enter the sum.",
      solution: String.raw`__Stewart.__ With $AD=CD=x$ and $BD=y$, {{ref:thm-stewart}} for the cevian $DB$ of triangle $ACD$ gives $x^2\cdot21+x^2\cdot9=30\left(y^2+9\cdot21\right)$, that is, $x^2-y^2=189$ ({{ref:fig:ch-aime03}}).

__Factoring.__ $(x-y)(x+y)=189=3^3\cdot7$ with $x>y>0$: the pairs $(1,189)$, $(3,63)$, $(7,27)$, $(9,21)$ give $(x,y)=(95,94)$, $(33,30)$, $(17,10)$, $(15,6)$. The last has $x=15=\tfrac12AC$, which puts $D$ on $AC$, so it is excluded.

The perimeters $2x+30$ are $220$, $96$, $64$, with sum $380$.

{{fig:ch-aime03}}`
    },
    "ch-aime01": {
      kind: "practice",
      hints: [
        String.raw`Look at four points of the circle, each the same number of degrees further on than the last. What relation holds among their chords?`
      ], slug: "2001-aime-i-13",
      answer: "174", prompt: "Enter $m+n$.",
      solution: String.raw`__Four points.__ Mark four points $P_0$, $P_1$, $P_2$, $P_3$ on the circle, each $d$ degrees further on than the one before (possible since $3d<360$) ({{ref:fig:ch-aime01}}). Then $P_0P_1=P_1P_2=P_2P_3=22$, the diagonals $P_0P_2$ and $P_1P_3$ are chords of $2d$-degree arcs, of length $y$, and $P_0P_3$ is the chord of a $3d$-degree arc, of length $z$.

__Ptolemy.__ {{ref:thm-ptolemy}} for $P_0P_1P_2P_3$ gives $y^2=22\cdot22+22z$, and we are told $y=z+20$. So $(z+20)^2=484+22z$, that is, $z^2+18z-84=0$, and the positive root is $z=-9+\sqrt{165}$.

So $m+n=9+165=174$. (This is the method of {{ref:ex-pentagon}}: any four equally spaced points on a circle give one equation among three chord lengths.)

{{fig:ch-aime01}}`
    },
    "ch-fermat": {
      kind: "practice",
      hints: [
        String.raw`Look at the quadrilateral $PBXC$. Which inequality holds among its sides and diagonals?`
      ], proof: true,
      problem: String.raw`Triangle $ABC$ has all its angles less than $120^\circ$. The equilateral triangle $BCX$ is built on $BC$ outside $ABC$. Prove that every point $P$ inside triangle $ABC$ satisfies $PA+PB+PC\ge AX$.`,
      solution: String.raw`__A convex quadrilateral.__ The angles at $B$ and $C$ are less than $120^\circ$, so $\angle ABX=\angle ABC+60^\circ<180^\circ$ and likewise at $C$: the triangle $ABC$ lies inside the $60^\circ$ angle $BXC$ ({{ref:fig:ch-fermat}}). So $P$ is inside that angle and on the other side of $BC$ from $X$, and $PBXC$ is a convex quadrilateral.

__Ptolemy's inequality.__ The {{ref:thm-ptolemy-ineq}} gives $PX\cdot BC\le PB\cdot XC+PC\cdot BX$, and the sides of $BCX$ are equal, so $PB+PC\ge PX$ (as in {{ref:ex-pompeiu}}).

__The triangle inequality.__ $PA+PB+PC\ge PA+PX\ge AX$.

__When equality holds.__ Equality needs $P$ on the arc $BC$ of the circle through $B$, $C$, $X$ and on segment $AX$: the point from which each side subtends $120^\circ$ (the Fermat point).

{{fig:ch-fermat}}`
    }
  },
  review: { title: "Review Problems", items: ["r-ptolemy", "r-median", "r-lehigh12", "r-pitot", "r-isosceles", "r-converse", "r-lehigh16", "r-ahsme88", "r-amc13", "r-chmmc14", "r-ahsme80", "r-lehigh09"] },
  challenge: { title: "Challenge Problems", items: ["ch-gmy23", "ch-aime03", "ch-amc14", "ch-aime91", "ch-aime01", "ch-fermat"] },
  marks: { hard: ["pp-simson-parallel", "pp-stewart-ptolemy", "p-hmmt01", "ch-aime91", "ch-aime01"], veryHard: ["ch-fermat"] }
};
