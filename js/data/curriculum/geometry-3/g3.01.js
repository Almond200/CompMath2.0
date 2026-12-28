// Geometry III · see curriculum/packets/G3.1.md and tools/curriculum/verify/g3_01.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["geometry-3/G3.1"] = {
  title: "Auxiliary Constructions and Strategic Angle Chasing",
  opening: {
    body: String.raw`Two perpendiculars have been drawn in an acute triangle. The foot of the perpendicular from $C$ to $AB$ is $D$, and the foot from $B$ to $AC$ is $E$. You can add just one line or curve to {{ref:fig:feet}}.

{{fig:feet}}

One reader wants to find $\angle BDE$ given $\angle BCE$. Another wants $AE$ given $AB$, $AC$ and $AD$. Can the same pencil stroke help both readers?

Make a prediction on your own copy of the picture. Draw what you would try first. Beside it, write one consequence for the angle and one for the length. If your idea helps only one reader, keep it. Which part of the other question is still out of reach?

Now slide $C$ a little along ray $AC$, keeping the triangle acute. One foot stays put and the other moves. Can you explain why your construction should still work? We will come back to your drawing in Section G3.1.3.

### From Geometry II to Geometry III

In Chapter G2.12 you saw what a rotation can bring together and what a reflection can straighten. Here you will often have to invent the figure you want to end up with. Suppose you need three lengths to form a triangle. Which length will you leave in place? Where must an endpoint land? Even after you choose a center and an angle, the two directions of turn can give very different results.

A familiar method can also cost you time. In Section G3.1.4 rotations solve two problems. In one of them a single equation does the same job. Try to spot what makes that shorter route available in just one picture.

A construction earns its place by doing a particular job. Before adding anything to a crowded diagram, try completing the sentence "I could finish if I had …" with a pair of similar triangles, a product of lengths or a path that could be straightened. Sometimes the best choice is to turn the diagram and put a different line on the horizontal axis.

### What you need

- Similarity and area ratios (G1.3.1, G1.3.3), right triangles (G1.4.1, G1.4.3) and bisectors (G1.3.4).
- Inscribed angles and tests for cyclicity (G2.2.1, G2.3.3), secants and tangents (G2.2.3, G2.2.4).
- The extended sine law and cosine law (G2.7.3–5), angle identities (A2.16.4–5, A2.17.1–2, A2.17.5), rotations and reflections (G2.12.2, G2.12.3).
- The dot product and area by determinants (G2.13.2, G2.13.4).`
  },
  sections: {
    "G3.1.1": {
      body: String.raw`A chord $AB$ cuts off a minor arc of $120^\circ$. In {{ref:fig:turn}} the vertex $X$ sees the short arc and $Y$ sees the long one. Move your pencil along $XA$ toward $A$, then turn it to point in the direction from $X$ to $B$. Repeat with $Y$.

{{fig:turn}}

{{item:c-turn}}

At $X$ the turn is $60^\circ$ counterclockwise. At $Y$ it is $120^\circ$ clockwise. The answers differ by half a turn. That is exactly what we can afford to forget when all we need is the direction of a line.

:::definition turn | Directed angle between lines | ; directed angle convention
Write $\measuredangle(l,m)$ for the counterclockwise turn from line $l$ to line $m$, measured modulo $180^\circ$. Thus two values represent the same turn if their difference is an integer multiple of $180^\circ$. Write $\measuredangle AXB$ for $\measuredangle(XA,XB)$, using the lines through the indicated points.
:::

Replacing a ray by its opposite adds or subtracts $180^\circ$, so the definition is independent of which ray on each line we use. Swapping the two lines reverses the sign. A zero turn means parallel or coincident lines. Lengths such as $XA$ are still ordinary nonnegative distances.

{{item:ex-turn}}

### Cancel the middle direction

If $l,m,n$ make angles $u,v,w$ with a fixed axis, the two turns $v-u$ and $w-v$ add to $w-u$. Hence, modulo $180^\circ$,

$$\begin{aligned}
\measuredangle(l,m)+\measuredangle(m,n)\\
=\measuredangle(l,n).
\end{aligned}$$

This lets us replace a troublesome line by a better one in the middle of a chase. In particular, turning both lines by $90^\circ$ leaves their difference unchanged.

:::lemma chord | One chord, two vertices | directed chord test
For four distinct points $A,B,X,Y$ with neither $X$ nor $Y$ on line $AB$, the four points are concyclic exactly when $\measuredangle AXB=\measuredangle AYB$ modulo $180^\circ$.
:::

__Proof.__ On the same side of $AB$ the turns from the first ray to the second have the same sign, so equality means the ordinary angles are equal. On opposite sides their signs differ and the two ordinary angles must add to $180^\circ$, as in {{ref:fig:turn}}. These are precisely the two cases of the inscribed angle criterion and its converse (G2.3.3). $\square$

The exclusion of points on $AB$ matters: four collinear points can give two zero turns.

{{item:ex-exterior}}

### Practice

{{item:p-rotate-lines}}

{{item:p-circle}}

{{item:p-direction}}`
    },
    "G3.1.2": {
      body: String.raw`Suppose the target is a ratio along a side. A line through an interior point might create several similar triangles. Which pair would have the two parts of the requested side as their edges?

In {{ref:fig:cevian}}, $D$ divides $BC$ in the ratio $BD:DC=2:3$, $E$ is the midpoint of $AD$, and $BE$ meets $AC$ at $F$. Find $AF:FC$. The segment $AD$ from a vertex to the opposite side is a __cevian__.

{{fig:cevian}}

The midpoint gives a half, but on the wrong segment. We would like $F$ to be the midpoint of something on $AC$.

{{item:c-parallel}}

{{item:ex-ratio}}

A useful test for a construction is to replace the numbers by variables. If $BD/BC=t$ and $AE/AD=u$, the same two similarities give $AF/FC=ut/(1-u)$ for $0<t,u<1$. In particular $F$ approaches $A$ if either fraction approaches zero, which agrees with the picture. The fraction of the whole side is $AF/AC=ut/(1-u+ut)$.

{{item:ex-median}}

The parallel in {{ref:ex-ratio}} transfers a fraction. The half-turn in {{ref:ex-median}} transfers an entire side. In each case the target tells us what must survive the move.

### Practice

{{item:p-reverse}}

{{item:p-reflect}}

{{item:p-scale}}

{{item:p-extend}}`
    },
    "G3.1.3": {
      body: String.raw`Take out your drawing from {{ref:fig:feet}}. If you expressed $AE$ by comparing the right triangles $ADC$ and $AEB$, you already have $AD/AC=AE/AB$. That fixes the length. What does your construction say about the angle at $D$?

{{fig:retry}}

In {{ref:fig:retry}}, trace the two angles $\angle BDE$ and $\angle BCE$ out to the ends of their rays. They both use $B$ and $E$. To apply the chord test we would need one curve through four points. Which two facts in the original drawing put the points there?

{{item:open}}

The right angles at $D$ and $E$ put both feet on the circle with diameter $BC$. Now look at the picture a second way. Read the same circle from $A$ along the sides, and the product $AD\cdot AB=AE\cdot AC$ from similarity reappears as a power. Moving $C$ changes the circle, but both right angles survive.

{{item:ex-feet}}

### A change in the order of the points

{{item:ex-obtuse}}

In both pictures the directed statements and the product survive. To report an ordinary angle, recover the side of the chord. To apply a product, measure from the intersection to each endpoint, including the nearer one.

{{item:c-wrong}}

### Practice

{{item:p-foot}}

{{item:p-diameter}}

{{item:p-bisect}}`
    },
    "G3.1.4": {
      body: String.raw`The opening of Chapter G2.12 used a turn to make a triangle out of $8,6,10$. Try to reconstruct that move from the end result. Suppose $P$ lies inside equilateral $ABC$ and you want a triangle with side lengths $PA,PB,PC$. This time keep $PB$ in place. Call the missing vertex $Q$. Before choosing a motion, write down the two requirements:

$$PQ=PA,\qquad BQ=PC.$$

The first suggests building an equilateral triangle on $AP$. That gives two candidates. In {{ref:fig:fork}} both $Q$ and $R$ are the right distance from $P$. Which one will make the second equation true for every interior $P$?

{{fig:fork}}

Read $PC$ and $QB$ as a pair of segments to match. If $P$ goes to $Q$, where must $C$ go? Try the same test with $R$ before checking your choice.

{{item:c-image}}

{{item:ex-pompeiu}}

### When the target changes

What changes if the point is on the circumcircle and the target is a sum? Before drawing another equilateral triangle, ask which segment would have to become the entire straight path. Then check whether the original four points already give an equation for it.

{{item:ex-sum}}

One construction produced a new triangle and the other a straight line. Predict the destination of an endpoint first. A beautifully drawn equilateral triangle on the wrong side of a segment can leave the original distances just as far apart.

### Practice

{{item:p-inner}}

{{item:p-diagonal}}

{{item:p-fold}}`
    },
    "G3.1.5": {
      body: String.raw`A solution can be correct and still be a poor choice under time pressure. Before committing to a calculation, count the quantities you would have to introduce. A line that carries several known distances is an attractive axis. Equal angles might instead let you avoid coordinates entirely.

{{item:ex-axis}}

{{item:ex-compete}}

### Build the point, then check it

Sometimes a point is given by conditions that are hard to use, while the conclusion would be easy to build. Turn the problem around. Build a second point that has the property you want, and show that it satisfies the given conditions. If only one point can satisfy them, the two points are the same. The second point is often called a __phantom point__, because it disappears at the end.

{{item:ex-phantom}}

The last step carries the logic. Without it you have proved the converse of what was asked.

{{item:c-phantom}}

The same idea finds the center of a circle. Do not intersect perpendicular bisectors. Guess where the center should be, build that point and check three distances.

{{item:ex-lover}}

### Practice

For the first two problems, write down two possible first moves and predict the next equation each would give you. Choose one, then solve. When you read the solution, check whether the other route really would have been longer.

{{item:p-slide}}

{{item:p-altitude}}

{{item:p-square-centers}}

{{item:p-far}}

{{item:p-ten}}

{{item:p-exterior}}

{{item:p-tracks}}

{{item:p-limit}}

Before moving on, compare the last two problems. In each, mark the point where the straight path would touch the line. What did you have to prove after finding that point?`
    },
    "G3.1.6": {
      body: String.raw`The final Challenge Problem of Chapter G2.5 used Ptolemy's inequality to bound a sum of three distances. It identified where equality would have to occur. Here we will construct that point, prove it lies in the permitted region and find out what happens when it reaches a vertex.

The straight path in {{ref:ex-sum}} suggests a way to minimize a sum of distances. But a lower bound is only half a solution. The point where equality would hold might be forbidden.

{{item:ex-wall}}

### Three destinations

Choose a point $P$ in or on triangle $ABC$ to minimize $PA+PB+PC$. If you could make the three distances successive legs of a journey, the distance between its endpoints would be a lower bound.

Draw the equilateral triangle $ABK$ outside $ABC$ and rotate about $A$ taking $B$ to $K$ and $P$ to $Q$. In {{ref:fig:path}}, $PQ=PA$ and $QK=PB$. Thus

$$PC+PA+PB=CP+PQ+QK\ge CK.$$

{{fig:path}}

The endpoints are fixed. Equality requires $C,P,Q,K$ in that order, allowing coincidence. For an interior point, the $60^\circ$ angle of $APQ$ would then give $\angle CPA=120^\circ$. Since $QA$ makes $60^\circ$ with $QP$, it makes $120^\circ$ with $QK$. Undoing the rotation at $Q$ gives $\angle APB=120^\circ$ as well. Can we be sure such a point exists?

{{item:c-boundary}}

:::theorem fermat | Three-distance minimum | ; three-distance minimum
For a nondegenerate triangle with every angle below $120^\circ$, the minimizing point is interior and its three angles between successive rays to the vertices are $120^\circ$. This is the __Fermat point__ in the interior case. The minimum equals $CK$ with $K$ constructed outside as in {{ref:fig:path}}. If an angle is at least $120^\circ$, its vertex minimizes the sum.
:::

### Find the point before optimizing

The straight path tells us where to look. If equality holds, $P$ must be on $CK$ and $\angle APB$ must be $120^\circ$. Where have we seen a fixed angle on a fixed chord?

{{item:c-locus}}

Draw the circumcircle of $ABK$. The arc $AB$ opposite $K$ is the right one, since each point there sees $AB$ under $180^\circ-60^\circ=120^\circ$. But the circle already meets $CK$ at $K$. We need a second intersection, on the segment, in the interior of $ABC$.

### Where does the ray leave the circle?

Start at $K$ and travel toward $C$. In {{ref:fig:locus}}, let $T$ be the crossing of $KC$ and $AB$.

{{fig:locus}}

Why must the crossing be between $A$ and $B$? The triangles $ABC$ and $ABK$ lie on opposite sides of $AB$, so together they form the simple quadrilateral $ACBK$. At $A$ its interior angle is $\angle CAB+60^\circ$, strictly below $180^\circ$. The same holds at $B$, and the angles at $C$ and $K$ are already below $180^\circ$. The quadrilateral is convex. Its diagonals therefore meet strictly inside both segments.

Now $T$ is inside the disk because it is strictly between the endpoints of the chord $AB$. Along the line $KT$ the part inside the disk is an interval. One end is $K$, and the other end, call it $P$, must be beyond $T$. So far we know the order $K,T,P$ on the ray. We still have to decide whether we reach $P$ or $C$ first.

### Which comes first?

Since $P$ lies across $AB$ from $K$, it is on the desired arc and $\angle APB=120^\circ$. If $C=P$, the angle at $C$ would be exactly $120^\circ$, contrary to our hypothesis.

Suppose instead we reach $C$ before $P$. Then $C$ is strictly between $T$ and $P$, inside triangle $ABP$. Look at the two base angles in {{ref:fig:order}}. The ray $AC$ lies strictly inside angle $BAP$ and the ray $BC$ lies strictly inside angle $ABP$. Hence

$$\begin{aligned}
\angle CAB&<\angle PAB,\\
\angle CBA&<\angle PBA.
\end{aligned}$$

{{fig:order}}

Subtracting these smaller angles from $180^\circ$ would give $\angle ACB>\angle APB=120^\circ$. That rules out the other wrong order. The actual order must be $K,T,P,C$.

This proves more than membership in $CK$. Since $T$ is an interior point of side $AB$, the open segment from $C$ to $T$ lies strictly inside triangle $ABC$. That is exactly where we found $P$.

### Does the rotation land on the path?

Go back to {{ref:fig:path}}. The point $Q$ must be the image of $P$ under the original turn. We cannot simply place it wherever it makes the path straight.

On the circle, $\angle APK=\angle ABK=60^\circ$ because $P$ and $B$ lie on the same side of chord $AK$. Also $KP$ passes through the interior point $T$ of $AB$, so $\angle AKP<\angle AKB=60^\circ$. In triangle $APK$ the remaining angle at $A$ therefore exceeds $60^\circ$. Comparing opposite sides gives $PK>PA$.

There is room to mark $Q$ strictly between $P$ and $K$ with $PQ=PA$. Since $\angle APQ=60^\circ$, triangle $APQ$ is equilateral. To check the direction, sweep from ray $AP$ toward $AK$ through $AB$. This sweep is less than $180^\circ$ because $AP$ is inside angle $CAB$ and $\angle CAB+60^\circ<180^\circ$. Ray $AQ$ is inside that sweep. Thus the $60^\circ$ turn from $AP$ to $AQ$ goes the same way as the turn from $AB$ to $AK$. It is precisely the rotation we needed.

Consequently $QK=PB$ and the order is $C,P,Q,K$. Now we have equality:

$$PA+PB+PC=PQ+QK+CP=CK.$$

The rays $PA,PB$ make a $120^\circ$ angle. Each makes $60^\circ$ with $PK$ by the inscribed angle theorem, hence $120^\circ$ with its opposite ray $PC$.

Could another point give equality? It would have to lie on $CK$, and inside or on the triangle, hence on $CT$. It cannot be $A$ or $B$ because $CK$ crosses $AB$ at the interior point $T$. Thus $PQ$ and $QK$ are nonzero. Undoing the turn at $Q$ gives $\angle APB=120^\circ$. This argument uses only $P,Q,K$ in order and still works if $P=C$. That case would give $\angle ACB=120^\circ$, excluded here since all three angles are strictly smaller. Nor can $P=T$, where $A,T,B$ are collinear. Our point must therefore lie on the same arc, at the unique second intersection.

### When a vertex wins

Suppose $\angle A\ge120^\circ$. Let $u,v$ be unit vectors from $A$ toward $B,C$. The projection of a vector onto a unit direction never exceeds its length. Writing $p$ for the vector from $A$ to $P$ gives

$$\begin{aligned}
PB+PC &\ge AB+AC-p\cdot(u+v),\\
\lVert u+v\rVert^2 &=2+2\cos A\le1.
\end{aligned}$$

So the saving in $PB+PC$ cannot exceed $PA$. At $A$ equality holds. Could it hold elsewhere, even when $\angle A=120^\circ$? Both projections would have to be exact. That puts $P$ on both lines $AB$ and $AC$, whose only common point is $A$. This argument even covers points outside the triangle.

At $A=120^\circ$ the enlarged angle at $A$ reaches $180^\circ$. The line $CK$ now passes through $A$ itself. By symmetry it passes through $B$ when $\angle B=120^\circ$. If it is $C$ that reaches $120^\circ$, the second intersection is $C$. These are the two ways our interior construction can reach the boundary.

{{item:ex-min}}

### Practice

{{item:p-min}}

{{item:p-threshold}}

{{item:p-columbus14}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

A directed angle lets a chord carry information past a change in point order. A parallel copies a ratio onto a different segment. A reflection can turn a foot into a midpoint, and a rotation can put three separate lengths into one triangle. In every case the requested quantity helps decide what to construct. And if the conclusion is easy to build, you can build it, check the given conditions and show that they allow only one point.

### Signals to look for

- Two right angles with the same opposite endpoints: look for the circle on that diameter, then decide whether you want an angle on a chord or a product on a secant.
- A midpoint and an unrelated ratio: transfer one fraction to the line of the other with a parallel.
- A sum of lengths: make it a path, and for a minimum check the order of the points where equality would occur.
- Given angles that lead nowhere, but a simple conclusion: build the point from the conclusion and check it.
- Several feet on one line: take that line as an axis. Two independent angle bisectors may instead give two ratios at once.

### Where this goes next

What if you know the right triangles to compare but there are too many ratios to keep track of? Chapter G3.2 organizes those ratios around cevians and triangle centers.

### Reference cards

- [[angle-chasing]] Moving an angle from one line to another, directed angles included.
- [[power-of-a-point]] The products to use once a hidden circle is found.
- [[phantom-point]] Building the point from its conclusion and showing that it is the given one.
- [[rotation-trick]] A turn that joins separated lengths into one triangle.
- [[reflect-across-the-line]] The path and midpoint consequences of a reflection.`
  },
  items: {
    "ex-phantom": {
      kind: "example", 
      title: "Fifteen degrees twice",
      problem: String.raw`The point $P$ lies inside the square $ABCD$, and $\angle PAB=\angle PBA=15^\circ$. Prove that triangle $PDC$ is equilateral.`,
      solution: String.raw`Chasing angles from $P$ stops early: nothing is known about $PD$ or $PC$. So start from the conclusion.

__Build.__ Let $Q$ be the point inside the square for which $QDC$ is equilateral, as in {{ref:fig:phantom}}.

{{fig:phantom}}

__Check.__ Since $DQ=DC=DA$ and $\angle ADQ=90^\circ-60^\circ=30^\circ$, the isosceles triangle $ADQ$ has $\angle DAQ=75^\circ$. So $\angle QAB=15^\circ$. By symmetry $\angle QBA=15^\circ$.

__Identify.__ Inside the square only one ray from $A$ makes $15^\circ$ with $AB$, and only one ray from $B$ makes $15^\circ$ with $BA$. Both $P$ and $Q$ lie on both rays. Two different lines meet at most once, so $P=Q$, and $PDC$ is equilateral. $\square$`
    },
    "c-phantom": {
      kind: "checkpoint",
      q: String.raw`Someone builds $Q$ as in {{ref:ex-phantom}}, shows $\angle QAB=15^\circ$, and concludes $Q=P$. What is missing?`,
      choices: [String.raw`Nothing. One angle determines the point.`, String.raw`The angle at $B$. Every point of one ray from $A$ has the correct angle at $A$.`, String.raw`A proof that $P$ exists.`, String.raw`A proof that $QD=QC$.`],
      answer: "B",
      solution: String.raw`The condition $\angle QAB=15^\circ$ puts $Q$ on a ray, and so many points satisfy it. Only the two conditions together fix one point. The existence of $P$ is given, and $QD=QC$ holds by construction.`
    },
    "ex-lover": {
      kind: "example", slug: "2023-hmmt-november-theme-4", title: "A center without bisectors",
      solution: String.raw`The lengths $LO=VE=RE=RL=23$ are equal. That suggests parallelograms with equal sides.

__Build.__ Move $R$ by the same vector that takes $L$ to $O$ and $E$ to $V$, and call the result $X$ ({{ref:fig:lover}}).

{{fig:lover}}

__Check.__ $LRXO$ is a parallelogram, so $XO=RL=23$. $ERXV$ is a parallelogram, so $XV=RE=23$. And $XR=OL=23$, because $R$ was moved by that distance.

So $X$ is equidistant from $R$, $O$ and $V$. Only one point has this property, the center of their circle. The radius is $23$. The length $OV=20$ was not needed.`
    },
    "p-far": {
      kind: "practice", answer: "6", prompt: "Enter a number.",
      title: "Seventy-five degrees",
      problem: String.raw`A square $ABCD$ has side length $6$. The point $P$ is on the same side of line $AB$ as the square, and $\angle PAB=\angle PBA=75^\circ$. Find $PC$.`,
      solution: String.raw`Build $Q$ outside the square with $QDC$ equilateral ({{ref:fig:p-far}}). Then $DQ=DA$ and $\angle ADQ=90^\circ+60^\circ=150^\circ$, so $\angle DAQ=15^\circ$ and $\angle QAB=75^\circ$. By symmetry $\angle QBA=75^\circ$. The two rays from $A$ and $B$ meet only once, so $P=Q$ and $PC=DC=6$.

Compare this with {{ref:ex-phantom}}: the two equilateral triangles on $DC$, one on each side, give the two angles $15^\circ$ and $75^\circ$.

{{fig:p-far}}`
    },
    "p-ten": {
      kind: "practice", answer: "70", prompt: "Enter a number.",
      title: "An angle at the apex",
      problem: String.raw`In triangle $ABC$, $AB=AC$ and $\angle BAC=80^\circ$. The point $P$ inside the triangle satisfies $\angle PBC=10^\circ$ and $\angle PCB=30^\circ$. Find $\angle PAB$ in degrees.`,
      hints: [String.raw`The $10^\circ$ at $B$ is the difference between $60^\circ$ and $50^\circ$.`],
      solution: String.raw`The angles at $B$ and $C$ are $50^\circ$. Build the equilateral triangle $BCD$ on the same side as $A$, as in {{ref:fig:ten}}.

{{fig:ten}}

Since $AB=AC$ and $DB=DC$, line $AD$ is the axis of symmetry, so $\angle BDA=30^\circ$. Also $\angle ABD=60^\circ-50^\circ=10^\circ$. Compare triangles $ABD$ and $PBC$: $BD=BC$, the angles at $B$ are both $10^\circ$, and the angles at $D$ and $C$ are both $30^\circ$. So they are congruent, and $BA=BP$.

Now $\angle ABP=50^\circ-10^\circ=40^\circ$. In the isosceles triangle $ABP$ the angle at $A$ is $\frac{180^\circ-40^\circ}2=70^\circ$.`
    },
    "open": {
      kind: "checkpoint",
      q: String.raw`Which segment is a diameter of a circle guaranteed to go through both feet?`,
      choices: ["$AB$", "$AC$", "$BC$", "$DE$"], answer: "C",
      solution: String.raw`Both right angles have $B$ and $C$ as the other two vertices. Choosing $DE$ because it joins the feet confuses the vertices of the right angles with the endpoints of the diameter.`
    },
    "c-turn": {
      kind: "checkpoint", q: String.raw`What is the ordinary angle $\angle AYB$ in degrees?`, answer: "120",
      solution: String.raw`It intercepts the $240^\circ$ arc, so its measure is $120^\circ$. The sign of the turn is a separate question.`
    },
    "ex-turn": {
      kind: "example", title: "The ray that points backward",
      problem: String.raw`The directions of two lines from the positive horizontal are $147^\circ$ and $22^\circ$, in that order. What is their directed angle in $[0^\circ,180^\circ)$? What is their acute angle? The two colored rays in {{ref:fig:rays}} show the specified directions.

{{fig:rays}}`,
      solution: String.raw`Subtract in the order "destination minus start." The turn is $22^\circ-147^\circ=-125^\circ$, represented by $55^\circ$. The acute angle is also $55^\circ$. On reversing the order, the directed answer becomes $125^\circ$ but the acute angle stays $55^\circ$. Taking the absolute difference too early loses precisely that distinction.`
    },
    "ex-exterior": {
      kind: "example", title: "A crossing beyond the circle",
      problem: String.raw`The vertices $A,B,C,D$ occur in order around a circle. The lines $AB$ and $DC$ meet at $P$, with $P,B,A$ and $P,C,D$ in that order. Given $\angle BAD=35^\circ$ and $\angle ADC=72^\circ$, find $\angle BPC$.

{{fig:outside}}`,
      solution: String.raw`First look at the target rays in {{ref:fig:outside}}. Both already belong to the large triangle $PAD$. Its angles at $A$ and $D$ are $35^\circ$ and $72^\circ$, so the answer is $73^\circ$.

Why can a short chase inside the circle give the wrong answer? The {{ref:chord}} gives $\measuredangle ABC=\measuredangle ADC$. The ordinary angles are supplementary because $B,D$ are on opposite sides of $AC$. Thus $\angle ABC=108^\circ$ and $\angle PBC=72^\circ$. Similarly $\angle PCB=35^\circ$. The small triangle agrees. The circle was useful for checking the ray directions, but the large triangle alone was enough.`
    },
    "p-rotate-lines": {
      kind: "practice", problem: String.raw`Lines $l,m,n$ satisfy $\measuredangle(l,m)=133^\circ$ and $\measuredangle(n,m)=48^\circ$. A line $k$ is perpendicular to $n$. Find the representative of $\measuredangle(k,l)$ from $0$ through $179$ degrees. The lines have been moved through one point in {{ref:fig:lines}}.

{{fig:lines}}`,
      answer: "5", solution: String.raw`Take $l$ as direction zero. Then $m$ has direction $133^\circ$, so $n$ has direction $85^\circ$, and $k$ has direction $175^\circ$. Turning back to $l$ takes $5^\circ$ modulo a half-turn.`
    },
    "p-direction": {
      kind: "practice",
      answer: "110",
      problem: String.raw`Four distinct points $A$, $B$, $X$, $Y$ lie on a circle, in an unknown order. Measured counterclockwise from the horizontal, the directions of the lines $XA$, $XB$, $YA$ and $AB$ are $25^\circ$, $140^\circ$, $70^\circ$ and $100^\circ$. Find the direction of the line $XY$, from $0^\circ$ up to $180^\circ$.`,
      solution: String.raw`All angles are modulo $180^\circ$, so the order of the points does not matter.

__The line $YB$.__ The chord $AB$ is seen under the same directed angle from $X$ and from $Y$. From $X$ it is $140^\circ-25^\circ=115^\circ$. So $YB$ has direction $70^\circ+115^\circ=185^\circ$, that is, $5^\circ$.

__The line $XY$.__ Now use the chord $YA$, seen from $X$ and from $B$: $\measuredangle YXA=\measuredangle YBA$. At $B$ the turn from $BY$ to $BA$ is $100^\circ-5^\circ=95^\circ$. So the turn from $XY$ to $XA$ is $95^\circ$ too, and $XY$ has direction $25^\circ-95^\circ=-70^\circ$, that is, $110^\circ$.

{{fig:p-direction}}

As a check, the chord $XY$ from $A$ and from $B$: $70^\circ-25^\circ=45^\circ$, and $5^\circ-140^\circ=-135^\circ$, which is the same turn. {{ref:fig:p-direction}} shows the four points.`
    },
    "p-circle": {
      kind: "practice", slug: "2011-amc-10b-17", prompt: "Enter the letter of your choice.", answer: "C",
      solution: String.raw`The diameter makes $\angle EAB=90^\circ$, so the two given angles are $40^\circ$ and $50^\circ$. Parallel lines $ED$ and $AB$ make $\angle BED=50^\circ$ (the rays are reversed together). Now $E$ and $C$ see chord $BD$ from opposite sides, giving $\angle BCD=180^\circ-50^\circ=130^\circ$, choice C.`
    },
    "c-parallel": {
      kind: "checkpoint", q: String.raw`Which line through $D$ would let the midpoint theorem make $F$ a midpoint on $AC$?`,
      choices: ["Parallel to $AC$", "Parallel to $BE$", "Perpendicular to $AD$"], answer: "B",
      solution: String.raw`The segment joining midpoints would be $EF$ ({{ref:fig:c-parallel}}). The opposite side must be parallel to that very segment. A parallel to $AC$ cannot even meet $AC$.

{{fig:c-parallel}}`
    },
    "ex-ratio": {
      kind: "example", title: "Copy a midpoint onto a side", problem: String.raw`Find $AF:FC$ in {{ref:fig:cevian}}.`,
      solution: String.raw`Let the parallel through $D$ to $BE$ meet $AC$ at $X$ ({{ref:fig:ratio}}). In triangle $ADX$, the line through the midpoint $E$ parallel to $DX$ makes $AF=FX$. In triangle $CBF$, similarity of $CDX$ and $CBF$ gives $CX/CF=CD/CB=3/5$. Thus $FX/FC=2/5$, so $AF:FC=2:5$.

{{fig:ratio}}

As a check, divide $AC$ into seven equal parts. Then $F$ is at the second division, $X$ at the fourth, and the last three parts form $CX$. All the required ratios hold.`
    },
    "ex-median": {
      kind: "example", title: "Complete a parallelogram",
      problem: String.raw`In triangle $ABC$, $AB=7$, $AC=9$ and the median $AM$ has length $5$. Find the cosine of the angle between the rays $AB$ and $AM$.`,
      solution: String.raw`The angle is in triangle $ABM$, where $BM$ is unknown. We could find $BC$ from the median formula, but we would then have to halve it. Instead double the median. Rotate $A$ halfway around $M$ to $T$. Since the same half-turn exchanges $B$ and $C$, $BT=AC=9$ in {{ref:fig:median}}.

{{fig:median}}

Now all three sides of $ABT$ are known. The triangle inequalities hold and the cosine law gives

$$\cos\angle BAM=\frac{49+100-81}{2\cdot7\cdot10}=\frac{17}{35}.$$

The positive sign fits: the opposite side $9$ is shorter than $10$, so the requested angle cannot be obtuse.`
    },
    "p-reverse": {
      kind: "practice", problem: String.raw`Keep the arrangement in {{ref:fig:ratio}}, but move $E$ along $AD$. If $BD:DC=2:3$ and $AF:FC=3:5$, find $AE/AD$.`, answer: "3/5",
      solution: String.raw`The parallel still gives $FX/FC=2/5$. Thus $AF:FX=3:2$, and similarity of $AEF$ and $ADX$ gives $AE/AD=AF/AX=3/5$. This lies strictly between zero and one.`
    },
    "p-reflect": {
      kind: "practice", slug: "1981-ahsme-19", prompt: "Enter the letter of your choice.", answer: "B",
      solution: String.raw`The midpoint $M$ suggests finding a second midpoint. Reflect $B$ across $AN$ to $T$ on ray $AC$. Since $BN$ is perpendicular to the mirror, $N$ bisects $BT$. Also $AT=14<19$, so $T$ lies on the side and $TC=5$. In triangle $BTC$ the midsegment $MN$ has length $5/2$, choice B ({{ref:fig:mirror}}).

{{fig:mirror}}`
    },
    "p-scale": {
      kind: "practice", slug: "2019-amc-8-24", prompt: "Enter the letter of your choice.", answer: "B",
      solution: String.raw`Exchange the roles of $A,B$ in {{ref:ex-ratio}}. Here the midpoint is on $BD$, and $AD/AC=1/3$. Thus $BF:FC=1:3$. Point $D$ has two thirds the altitude of $A$ above $BC$, so $E$ has one third. The area is $360\cdot(1/4)\cdot(1/3)=30$, choice B.`
    },
    "p-extend": {
      kind: "practice", slug: "1974-ahsme-25", prompt: "Enter the letter of your choice.", answer: "C",
      solution: String.raw`Half-turns around $N$ and $M$ send $D$ to $P$ and $C$ to $Q$, respectively. Hence $BP=AQ=AB$ and $QP=3AB$. The parallel bases $DC$ and $QP$ give similar triangles $ODC$ and $OPQ$ with scale $1:3$. Their heights sum to the parallelogram height, so the larger takes $3/4$ of it. Thus $[QPO]=\frac12\cdot3\cdot\frac34 k=9k/8$, choice C. Here and below brackets denote area.`
    },
    "ex-feet": {
      kind: "example", title: "One circle, two readings",
      problem: String.raw`In the opening diagram let $\angle BCE=\gamma$, $AB=12$, $AC=10$ and $AD=5$. Find $\angle BDE$ in terms of $\gamma$, and find $AE$.`,
      solution: String.raw`The order around the circle is $B,C,E,D$ in {{ref:fig:feet-circle}}. The chord $BE$ puts $C$ and $D$ on opposite sides, so $\angle BDE=180^\circ-\gamma$.

{{fig:feet-circle}}

The second target is a length on a line through $A$. The two secants from $A$ give

$$AD\cdot AB=AE\cdot AC.$$

Thus $AE=5\cdot12/10=6$. For an independent check, $AD/AC$ and $AE/AB$ both equal $\cos A=1/2$.`
    },
    "ex-obtuse": {
      kind: "example", title: "Reversing both rays",
      problem: String.raw`Keep $AB=12$, $AC=10$ but take $\angle BAC=120^\circ$. With the feet on the full lines, which answers in {{ref:ex-feet}} change?`,
      solution: String.raw`Both feet move past $A$, as in {{ref:fig:obtuse}}. Now $C$ and $D$ are on the same side of $BE$, so $\angle BDE=\gamma$ for the new $\gamma=\angle BCE$. The directed equality never changed.

{{fig:obtuse}}

The right triangle at $D$ has a $60^\circ$ angle at $A$, so $AD=5$ again. Now the chords meet inside the circle. Their unsigned products still give $5\cdot12=10\cdot AE$, so $AE=6$. Putting a minus sign on just one segment would spoil the equality.`
    },
    "c-wrong": {
      kind: "checkpoint", q: String.raw`If $\angle BAC=90^\circ$, what fails in the four-point argument?`,
      choices: ["The two feet coincide.", "There is no circle with diameter $BC$.", "The legs have different lengths."], answer: "A",
      solution: String.raw`Both feet equal $A$. The circle exists and passes through $A$, but there is no line $DE$ to define the requested angle. Equal legs would not fix this.`
    },
    "p-foot": {
      kind: "practice", problem: String.raw`In the acute configuration of {{ref:fig:feet}}, $AB=13$, $AC=14$, $BC=15$. Find $DE$.`, answer: "75/13",
      solution: String.raw`The two projections give $AD/AC=AE/AB=\cos A$. With the included angle at $A$ common, triangles $ADE$ and $ACB$ are similar in that order. The cosine law gives $(169+196-225)/(2\cdot13\cdot14)=5/13$, hence $DE=15(5/13)=75/13$. All angles are acute since $225<169+196$.`
    },
    "p-diameter": {
      kind: "practice", slug: "1963-ahsme-18", prompt: "Enter the letter of your choice.", answer: "A",
      solution: String.raw`The perpendicular bisector of a chord passes through the center, so $EF$ is a diameter. Hence $\angle EAF=\angle EMU=90^\circ$. At $E$ the two triangles use the same rays, so $EUM$ corresponds to $EFA$, choice A. The choice survives every permitted move of $U$.`
    },
    "p-bisect": {
      kind: "practice", slug: "1965-ahsme-30", prompt: "Enter the letter of your choice.", answer: "B",
      solution: String.raw`Since $CD\perp AB$, triangle $ACD$ is right at $D$. The two tangents from $F$ give $FC=FD$, so $\angle FDC=\angle DCA=90^\circ-\angle A$. Consequently $\angle FDA=\angle A$, whence $FA=FD$ and $F$ bisects $AC$. Also $\angle CFD=2\angle A$, and $\angle BCD=\angle A$ by complementary angles. But $\angle FDC$ and $\angle FDA$ are equal only for $\angle A=45^\circ$. A $30^\circ$ angle at $A$ already disproves the general bisector claim B.`
    },
    "c-image": {
      kind: "checkpoint", q: String.raw`Which image of $P$ in {{ref:fig:fork}} comes from the turn about $A$ that sends $C$ to $B$?`, choices: ["$Q$", "$R$", "Either one, since both triangles are equilateral."], answer: "A",
      solution: String.raw`The clockwise turn through $60^\circ$ sends $C$ to $B$ and $P$ to $Q$, so $BQ=CP$. The other turn sends $B$ to $C$. It gives $CR=BP$, a perfectly useful equality if we had kept $PC$ in place. The equilateral triangles alone settle only the first requirement.`
    },
    "ex-pompeiu": {
      kind: "example", title: "Three lengths that never met",
      problem: String.raw`An interior point $P$ of an equilateral triangle has $PA=3$, $PB=4$, $PC=5$. Find $AB^2$.`,
      solution: String.raw`The lengths suggest a $3,4,5$ triangle. Rotate as in {{ref:c-image}}. In {{ref:fig:three}}, $PQ=3$, $PB=4$ and $BQ=5$, so $PQ$ is perpendicular to $PB$.

{{fig:three}}

The ray $PQ$ makes $60^\circ$ with $PA$. Does that make $\angle APB$ equal to $30^\circ$ or $150^\circ$? An interior point sees side $AB$ under more than $60^\circ$: the angles at $A,B$ of $APB$ are each less than $60^\circ$. Thus only $150^\circ$ works. The cosine law now gives

$$AB^2=9+16-24\cos150^\circ
=25+12\sqrt3.$$

Conversely build $APB$ with the stated lengths and included angle. Its other two angles sum to $30^\circ$, so the equilateral apex on the side of $P$ encloses it. The same turn then recovers $PC=5$. A coordinate approach would have required eliminating both coordinates of $P$ as well as finding the side. The $3,4,5$ data explain why it was worth constructing a triangle before trying to locate $P$.`
    },
    "ex-sum": {
      kind: "example", title: "A triangle flattens",
      problem: String.raw`On the circumcircle of equilateral $ABC$, $P$ lies inside the arc $BC$ avoiding $A$. If $PB=4$ and $PC=7$, find $PA$.`,
      solution: String.raw`To bring $PC$ up to $A$, rotate around $B$ taking $C$ to $A$ through $60^\circ$. Its image $QA$ has length $7$, and $PQ=PB=4$. In {{ref:fig:arc}}, ray $PQ$ makes $60^\circ$ with $PB$ on the side of $A$. So does $PA$, by the inscribed angle on chord $BA$. Thus $Q$ is on ray $PA$ and cannot be beyond $A$ since $QA>PQ$. Hence $PA=11$.

{{fig:arc}}

There is also a one-line check. Ptolemy's theorem (G2.5.1) for $ABPC$ gives $AP\cdot BC=AB\cdot PC+AC\cdot PB$. Cancel the common side. This route works immediately because the four points are cyclic. The rotation still produced a useful triangle in {{ref:ex-pompeiu}}, where that shortcut was unavailable.`
    },
    "p-inner": {
      kind: "practice", slug: "1995-ahsme-19", prompt: "Enter the letter of your choice.", answer: "C",
      solution: String.raw`Write $DE=x$. The right triangle $CDE$ gives $DC=x/\sqrt3$. Since $\angle FDE=60^\circ$, we have $\angle BDF=30^\circ$, and $\angle DBF=60^\circ$. Hence $BD=2x/\sqrt3$ from $DF=x$. The outer side is $\sqrt3 x$, making the area ratio $1/3$, choice C.`
    },
    "p-diagonal": {
      kind: "practice", slug: "1978-ahsme-23", prompt: "Enter the letter of your choice.", answer: "C",
      solution: String.raw`Put $A=(0,0)$, $B=(s,0)$ and $D=(0,s)$. The square and equilateral triangle give $x+y=s$ and $y=\sqrt3 x$ at $F$. Thus the height is $s\sqrt3/(1+\sqrt3)$, and the area is $s^2\sqrt3/[2(1+\sqrt3)]=\sqrt3/2$, choice C.`
    },
    "p-fold": {
      kind: "practice", slug: "1991-ahsme-29", prompt: "Enter the letter of your choice.", answer: "B",
      solution: String.raw`Put $BP=x$ and $CQ=y$. Since $PA'=PA$, the cosine law at $B$ gives $x^2+1-x=(3-x)^2$, so $x=8/5$. At $C$ it gives $y^2+4-2y=(3-y)^2$, so $y=5/4$. Both points are on the sides. Now $AP=7/5$ and $AQ=7/4$ enclose $60^\circ$, so

$$PQ^2=49(1/25+1/16-1/20)=1029/400.$$

The positive root is $7\sqrt{21}/20$, choice B.`
    },
    "ex-axis": {
      kind: "example", title: "Do the axes need to be the sides?",
      problem: String.raw`In cyclic quadrilateral $ABCD$, diagonals meet at right angles at $T$. Given $AT=3$, $TC=5$ and $BT=4$, find the area.`,
      solution: String.raw`The known segments lie along two perpendicular lines. Set $T$ at the origin and take $A=(-3,0)$, $C=(5,0)$, $B=(0,4)$ in {{ref:fig:axis}}. A circle has equation $x^2+y^2+ux+vy+w=0$. The horizontal intercepts give $(x+3)(x-5)$, so $w=-15$. On the vertical axis the two roots also multiply to $-15$. One is $4$, so the other is $-15/4$, on the required side.

{{fig:axis}}

The area is half the product of the diagonals, by adding the areas of the four right triangles. It equals $8(4+15/4)/2=31$. Looking back, the only feature of the equation we used was the common product. Intersecting chords gives $4\cdot TD=3\cdot5$ at once, saving the entire equation.`
    },
    "ex-compete": {
      kind: "example", title: "Two ways to measure a small gap",
      problem: String.raw`Let $AB=13$, $BC=14$, $AC=15$. The altitude and internal angle bisector from $A$ end at $H$ and $T$ on $BC$. Find $HT$.`,
      solution: String.raw`In {{ref:fig:gap}} both unknown positions are on $BC$. Subtracting the two Pythagorean equations eliminates the height:

$$BH^2-(14-BH)^2=13^2-15^2.$$

Hence $BH=5$. The bisector theorem puts $BT=14(13/28)=13/2$, so $HT=3/2$. A check gives $AH=12$ from either right triangle.

{{fig:gap}}

A second route measures the small angle at $A$ between the two lines. The altitude makes $90^\circ-B$ with $AB$, and the bisector makes $A/2=90^\circ-(B+C)/2$. Since $AC>AB$ we have $B>C$, so the angle $HAT$ is $(B-C)/2$ and $HT=AH\tan\frac{B-C}{2}$. The sines of $B,C$ are $12/13,12/15$ and the cosines are $5/13,9/15$. Then

$$\begin{aligned}
\tan((B-C)/2)
&=\frac{\sin B-\sin C}{\cos B+\cos C}\\
&=\frac{1}{8}.
\end{aligned}$$

This agrees. If $B$ and $C$ had been given as angles, the second route would have started closer to the answer. Here finding the trig values already did most of the first calculation.`
    },
    "p-slide": {
      kind: "practice", answer: "672/65",
      problem: String.raw`Let $AB=13$, $AC=15$ and $BC=14$. As $D$ varies along segment $BC$, let $E$ and $F$ be its perpendicular projections onto $AB$ and $AC$, respectively. What is the least possible length of $EF$?

{{fig:slide}}`,
      solution: String.raw`Both endpoints of $EF$ move in {{ref:fig:slide}}. Before assigning a variable to each, ask whether their separation is a fixed fraction of a simpler length.

For $D$ between $B$ and $C$, the right angles at $E,F$ put $A,E,D,F$ on the circle with diameter $AD$. Its chord $EF$ subtends the fixed angle $A$. By the extended sine law,

$$EF=AD\sin A.$$

{{fig:slide-circle}}

In {{ref:fig:slide-circle}} the circle changes size, but the factor $\sin A$ stays fixed. The same formula holds at $D=B$ or $C$ by a right triangle. From {{ref:ex-compete}}, the altitude $AH=12$ lands $5$ units from $B$, inside the segment. Hence $AD$ is least at $D=H$. The area is $84$, so $\sin A=168/(13\cdot15)=56/65$. The minimum is $12(56/65)=672/65$.

Coordinates would work too. With $BD=x$ the two projections would have to be found separately. Once we have the chord, the only expression left to minimize is $AD^2=144+(x-5)^2$.`
    },
    "p-square-centers": {
      kind: "practice", answer: "221",
      problem: String.raw`Triangle $ABC$ has $AB=7$, $AC=15$ and $BC=20$. Squares are built externally on $AB$ and $AC$, with centers $X$ and $Y$ respectively. Find $XY^2$.

{{fig:squares}}`,
      solution: String.raw`In {{ref:fig:squares}} two different sides of the triangle have acquired the same extra factor. From $A$ to a square's center is half a diagonal. So a turn of $45^\circ$ and a stretch by $\sqrt2$ can take $X$ to $B$. What does that same map do to $Y$?

Put $A=(0,0)$ and $B=(7,0)$ with $C$ above the axis. The two distances from $C$ give $C=(-9,12)$. Turn counterclockwise about $A$ and stretch as planned. The ray $AY$ is already $45^\circ$ counterclockwise from $AC$. Thus $Y$ goes to the existing corner $F$, a quarter turn from $C$. In {{ref:fig:quarter}} this gives $F=(-12,-9)$.

{{fig:quarter}}

The map multiplies every squared distance by $2$. Hence $2XY^2=BF^2=19^2+9^2=442$, giving $221$.

With three sides given, the cosine law is just as competitive. We have $\cos A=-3/5$ and $\sin A=4/5$. The turn from $AX$ through $AB,AC$ to $AY$ is $A+90^\circ$. It is reflex here, but its cosine equals that of the smaller angle. Thus

$$\begin{aligned}
XY^2&=\tfrac12(7^2+15^2)\\
&\quad-7\cdot15\cos(A+90^\circ)\\
&=137+84.
\end{aligned}$$

The turn saves finding either center. The cosine route saves finding $C$ and exposes a useful fact. The extra $84$ is twice the area of $ABC$.`
    },
    "p-tracks": {
      kind: "practice", answer: "875/16",
      problem: String.raw`Points $A$ and $B$ are on the same side of a line, at distances $5$ and $7$ from it. Their feet $H,K$ are $13$ units apart. Points $P,Q$ on the line satisfy $PQ=4$ and $AP+BQ=15$. Find $AP\cdot BQ$.

{{fig:tracks}}`,
      solution: String.raw`The sum is given. Knowing the ratio of the two lengths would finish the problem. What could make that ratio equal to the ratio of the two known heights?

Take the positive direction from $H$ to $K$ in {{ref:fig:tracks}}. If $Q$ is $4$ units to the left of $P$, then the horizontal displacements on the path from $A$ to $P$ and from $Q$ to $B$ add to $17$. The lengths alone would have to total at least $17$. So $Q$ is to the right.

Slide $B$ left by $4$ and reflect the result across the line to $T$. Then $PT=BQ$. In {{ref:fig:joined}} the horizontal and vertical separations of $A,T$ are $9$ and $12$, so $AT=15$.

{{fig:joined}}

Now the given sum says $AP+PT=AT$. Equality forces $P$ to be the crossing of $AT$ with the line. Conversely this crossing and the point $4$ units to its right satisfy both conditions. Similarity gives $AP:PT=5:7$. The lengths are $25/4$ and $35/4$, with product $875/16$.

There is a short algebraic check. Let $s=AP$ and let $x$ be the signed coordinate of $P$ from $H$. Subtract $s^2=x^2+25$ and $(15-s)^2=(9-x)^2+49$ to get $3x=5s-20$. Substitution gives $(4s-25)^2=0$. The repeated root gives the same unique length. The geometric route explains why there is only one solution as soon as we see that $AT=15$.`
    },
    "p-limit": {
      kind: "practice", answer: "sqrt(34)+sqrt(85)",
      problem: String.raw`The feet $H,K$ of $A,B$ on a line are $13$ apart. The points $A,B$ are on the same side, with $AH=5$ and $BK=7$. This time $P$ must lie on the segment from $H$ to $X$, where $X$ is on $HK$ and $HX=3$. Point $Q$ is anywhere on the line with $PQ=4$. What is the least possible value of $AP+BQ$? Justify where it occurs.

{{fig:limit}}`,
      solution: String.raw`Would $15$ still work in {{ref:fig:limit}}? Measure from $H$ toward $K$. If $Q$ is behind $P$, the two horizontal distances alone total $17$. If $Q$ is ahead, slide $B$ back by $4$ and reflect it to $T$ ({{ref:fig:beyond}}). Then $BQ=PT$. The segment $AT$ crosses the line at distance $9\cdot5/12=15/4$ from $H$, beyond $X$. The lower bound $15$ survives, but equality is impossible.

{{fig:beyond}}

We still need to prove that the best choice is $X$. For any $P$ before $X$, the segment from $P$ to the crossing of $AT$ passes through $X$. So $X$ lies inside triangle $APT$. Extend $TX$ through $X$ to meet $AP$ at $Y$ as in {{ref:fig:shorter}}.

{{fig:shorter}}

Two triangle inequalities give

$$\begin{aligned}
AX+XT&<AY+YX+XT\\
&=AY+YT\\
&<AY+YP+PT=AP+PT.
\end{aligned}$$

Thus take $P=X$ and $Q$ four units ahead of $X$. The lengths are $\sqrt{3^2+5^2}$ and $\sqrt{6^2+7^2}$. Their sum $\sqrt{34}+\sqrt{85}$ is below $17$, so this placement beats every choice in the other direction too.`
    },
    "p-altitude": {
      kind: "practice", slug: "2016-amc-12b-17", prompt: "Enter the letter of your choice.", answer: "D",
      solution: String.raw`Subtracting squares gives $BH=2$, $CH=6$, $AH=3\sqrt5$. The two angle bisectors split the same altitude. In $ABH$ we have $AQ:QH=7:2$, while in $ACH$ we have $AP:PH=9:6$. Thus $P$ lies above $Q$ and

$$PQ=3\sqrt5(7/9-3/5)=8\sqrt5/15,$$

choice D. Computing the lengths of the two bisectors would give distances along two different lines. Ratios on $AH$ put both points on the same scale immediately.`
    },
    "p-exterior": {
      kind: "practice", slug: "2007-aime-ii-3", answer: "578",
      solution: String.raw`The half-turn exchanging $A,C$ and $B,D$ must exchange $E,F$ since the exterior position fixes the choice of intersection. Take $A=(0,0)$, $B=(13,0)$, $D=(0,-13)$. The $5,12,13$ triangle has its right angle at $E$. Projection onto $AB$ gives $E=(144/13,60/13)$, using area for the height. Thus $F=(25/13,-229/13)$, and

$$EF^2=\frac{119^2+289^2}{169}=578.$$

The positive height at $E$ and the height below $-13$ at $F$ check the exterior choices. The half-turn saved a second intersection calculation. By itself it would only say that $EF$ is twice the distance from $E$ to the center. Coordinates finish the part the symmetry leaves open.`
    },
    "ex-wall": {
      kind: "example", title: "A mirror of finite length",
      problem: String.raw`For $A=(0,3)$, $B=(8,1)$ and $P=(x,0)$ with $0\le x\le4$, minimize $AP+PB$.`,
      solution: String.raw`Reflect $B$ to $T=(8,-1)$. The segment $AT$ crosses the axis at $x=6$ in {{ref:fig:wall}}, so the straight path is forbidden.

{{fig:wall}}

Put $U=(4,0)$. Project $AP$ onto the direction $AU$ and $TP$ onto $TU$. Since the unit vectors are $(4,-3)/5$ and $(-4,1)/\sqrt{17}$, the sum is at least

$$5+\sqrt{17}+(x-4)(4/5-4/\sqrt{17}).$$

Both factors in the last product are nonpositive. The minimum is $5+\sqrt{17}$, attained at $U$. An algebraic approach that squares the original sum must still impose $x\le4$ and check the endpoints.`
    },
    "c-locus": {
      kind: "checkpoint", q: String.raw`Which familiar circle contains points on the $C$ side of $AB$ that see $AB$ under $120^\circ$?`,
      choices: ["The circle with diameter $AB$", "The circumcircle of $ABK$", "The circle centered at $A$ through $K$"], answer: "B",
      solution: String.raw`The opposite vertex $K$ already sees $AB$ under $60^\circ$ ({{ref:fig:c-locus}}). Its circumcircle gives the supplementary angle on the other arc. A diameter would give a right angle.

{{fig:c-locus}}`
    },
    "c-boundary": {
      kind: "checkpoint", q: String.raw`If $\angle A=130^\circ$, why is an interior point with three $120^\circ$ gaps impossible?`,
      choices: [String.raw`$\angle BPC$ must exceed $130^\circ$.`, String.raw`Rotations no longer preserve distances.`, String.raw`The sum of the three gaps is below $360^\circ$.`],
      answer: "A", solution: String.raw`The two other angles in $BPC$ are strictly smaller than $B$ and $C$, so $\angle BPC>A$. Moving $P$ does not change the full turn around it.`
    },
    "ex-min": {
      kind: "example", title: "The shortest network in a right triangle",
      problem: String.raw`For $A=(0,0)$, $B=(4,0)$ and $C=(0,3)$ find the square of the minimum distance sum.`,
      solution: String.raw`The largest angle is $90^\circ$, so the straightened length really is attainable. The external apex is $K=(2,-2\sqrt3)$ ({{ref:fig:right-min}}). Hence $CK^2=4+(3+2\sqrt3)^2=25+12\sqrt3$.

{{fig:right-min}}

As a check, a cosine-law computation uses sides $3,4$ and included angle $150^\circ$. Minimizing three coordinate radicals directly would have hidden that fixed angle.`
    },
    "p-min": {
      kind: "practice", problem: String.raw`In the $13,14,15$ triangle of {{ref:ex-compete}}, the minimum of $PA+PB+PC$ is $m$ for $P$ in the closed triangle. Find $m^2$.`,
      answer: "295+168sqrt(3)", hints: [String.raw`Which side already has a known altitude and a known midpoint?`],
      solution: String.raw`Since $15^2<13^2+14^2$ the triangle is acute. On $BC$ place the exterior equilateral apex $K$ ({{ref:fig:base-min}}). Its horizontal offset from $A$ is $7-5=2$ and the vertical separation is $12+7\sqrt3$. Thus $m^2=4+(12+7\sqrt3)^2=295+168\sqrt3$.

{{fig:base-min}}`
    },
    "p-columbus14": {
      kind: "practice", slug: "2014-columbus-state-tournament-49",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`The three equal angles at $P$ add to $360^\circ$, so each is $120^\circ$: $P$ is the point that minimizes the sum of the distances to the vertices.

__Two similar triangles.__ In triangle $APB$ the angles at $A$ and $B$ add to $60^\circ$. The angle $\angle ABC=60^\circ$ is made of $\angle PBA$ and $\angle PBC$, so
$$\angle PAB=60^\circ-\angle PBA=\angle PBC.$$
Triangles $APB$ and $BPC$ also share the angle $120^\circ$ at $P$, so they are similar, with $A\to B$ and $B\to C$. Hence
$$\frac{PA}{PB}=\frac{PB}{PC},\qquad PB^2=8\cdot6=48,$$
and $PB=4\sqrt3$: choice (D).

__The same point on the straight path.__ The least sum is $8+6+4\sqrt3$. The equality construction gives the length of $CK$ as this sum, for the equilateral triangle $ABK$ built outside on $AB$.`
    },
    "p-threshold": {
      kind: "practice", answer: "sqrt(37)",
      problem: String.raw`Triangle $ABC$ has $CA=3$ and $CB=4$, and the third side $AB=d$ can be any length with $1<d<7$, as in {{ref:fig:threshold}}. Find the least $d$ for which the vertex $C$ minimizes $PA+PB+PC$ over the closed triangle.

{{fig:threshold}}`,
      solution: String.raw`By {{ref:fermat}}, a vertex wins exactly when its angle is at least $120^\circ$. When every angle is below $120^\circ$ the minimizing point is the interior point we constructed, and the uniqueness argument showed that no other point, $C$ included, reaches $CK$. So we need $\angle C\ge120^\circ$, which by the cosine law means
$$d^2=9+16-24\cos C\ge9+16+12=37.$$
The least value is $d=\sqrt{37}$, inside the allowed range since $37<49$. For $\sqrt{37}\le d<7$ the minimum is $PA+PB+PC=3+4=7$ at $C$, even though $C$ is the vertex opposite the longest side.

The threshold is not symmetric in the data. At the other end, $A$ takes over when $\angle A\ge120^\circ$, that is $16\ge9+d^2+3d$, which happens for $d\le(\sqrt{37}-3)/2\approx1.54$. Between the two thresholds the minimizing point is interior.`
    },
    "r-perimeter": {
      kind: "practice", slug: "1982-ahsme-10", prompt: "Enter the letter of your choice.", answer: "A",
      solution: String.raw`The broken side $MN$ would be useful if its two pieces filled in $MB$ and $NC$. Indeed $\angle MBO=\angle OBC=\angle MOB$ by the bisector and the parallel. Thus $MB=MO$ and likewise $NC=NO$. The perimeter is $AB+AC=30$, choice A.`
    },
    "r-square": {
      kind: "practice", slug: "1997-ahsme-9", prompt: "Enter the letter of your choice.", answer: "C",
      solution: String.raw`The two pieces to remove from the square are right triangles. Triangle $ABE$ has area $1$ and hypotenuse $\sqrt5$. The angle at $B$ in $BCF$ is complementary to $\angle ABE$, so $BCF$ is similar to $EBA$ with scale $2/\sqrt5$ (hypotenuse $BC$ corresponds to $EB$). Its area is $4/5$. This leaves $4-1-4/5=11/5$, choice C.`
    },
    "r-corner": {
      kind: "practice", slug: "2004-amc-10a-20", prompt: "Enter the letter of your choice.", answer: "D",
      solution: String.raw`Use a unit square. Equal hypotenuses $BE=BF$ and equal legs $AB=BC$ force $AE=CF=t$. Then $EF^2=2(1-t)^2$ and $BE^2=1+t^2$. Equating them gives $t^2-4t+1=0$, so $t=2-\sqrt3$ (the other root exceeds one). The area ratio is $(1-t)^2/t=t+1/t-2=2$, choice D.`
    },
    "r-extend": {
      kind: "practice", slug: "2004-hmmt-february-geometry-6", answer: "90",
      solution: String.raw`The extension makes $EBC$ a copy of $EAD$ at scale $7/17$. The legs of the trapezoid are therefore $10/17$ of the two corresponding long sides. Multiply all sides of $EAD$ by $10/17$ to get $6,8,10$. The side corresponding to $AD$ is the hypotenuse, so $\angle E=90^\circ$.`
    },
    "r-project": {
      kind: "practice", slug: "1991-ahsme-19", prompt: "Enter the letter of your choice.", answer: "B",
      solution: String.raw`The parallel makes $DE$ a vertical difference if $CB$ is horizontal. Set $C=(0,0)$, $A=(0,3)$, $B=(4,0)$. The vector $(4,-3)$ turns to $(3,4)$, so the required side of $AB$ gives

$$D=A+\frac{12}{5}(3,4)=(36/5,63/5).$$

Thus $E=(36/5,0)$ lies beyond $B$. Since $DB=13$, the reduced ratio is $63/65$. Its numerator and denominator sum to $128$, choice B.`
    },
    "r-pair": {
      kind: "practice", answer: "48",
      problem: String.raw`In acute triangle $ABC$, the perpendiculars from $C$ to $AB$ and from $B$ to $AC$ have feet $D$ and $E$, respectively. Let $F,G$ be the midpoints of $AD,AE$, and let $N$ be the midpoint of $DE$. The perpendicular bisector of $DE$ meets $BC$ at a single point $X$. Given $FG=6$ and $BC=20$, find the area of triangle $DXE$.

{{fig:pair}}`,
      solution: String.raw`In {{ref:fig:pair}} the midpoints give $FG\parallel DE$ and $DE=2FG=12$. That gives the base. Extending the parallel tells us little about the height. Why was the full length $BC$ supplied?

The right angles at $D$ and $E$ put them on the circle with diameter $BC$. Its center lies on both $BC$ and the perpendicular bisector of its chord $DE$. The problem has already located that center for us. It is $X$.

{{fig:pair-circle}}

In {{ref:fig:pair-circle}}, $XD=XE=10$. The foot $N$ from $X$ bisects the chord, so $XN=\sqrt{10^2-6^2}=8$. The area is $12\cdot8/2=48$. Had we started with the circle we would still have needed the midpoints to find the chord length.`
    },
    "r-medians": {
      kind: "practice", slug: "1982-ahsme-21", prompt: "Enter the letter of your choice.", answer: "E",
      solution: String.raw`Use $BC$ as unit. Put $C=(0,0)$, $B=(1,0)$ and $A=(0,t)$ with $t>0$. Directions of the medians are $(1,t)$ and $(-1,t/2)$. Their dot product gives $t^2=2$. Consequently $BN^2=1+2/4=3/2$ in these units. Restoring scale gives $s\sqrt6/2$, choice E.`
    },
    "r-cross": {
      kind: "practice", slug: "1963-ahsme-38", prompt: "Enter the letter of your choice.", answer: "E",
      solution: String.raw`Let $BE=x$. Parallel sides give two comparisons. Triangles $FEA$ and $BEC$ give $AF/BC=32/x$. Triangles $FGD$ and $FBA$ give $FD/FA=24/(32+x)$. Thus $AD/AF=(8+x)/(32+x)$. Since $AD=BC$,

$$\frac{x}{32}=\frac{8+x}{32+x}.$$

The linear terms cancel, giving $x^2=256$ and $x=16$, choice E. Then $FD/FA=1/2$ as the first ratio also implies.`
    },
    "r-trapezoid": {
      kind: "practice", slug: "2021-fall-amc-12a-21", prompt: "Enter the letter of your choice.", answer: "C",
      solution: String.raw`Orient the diagonal horizontally with $C=(0,0)$ and $A=(6,0)$. Then $B=(2,b)$ and $D=(3,-d)$ for positive $b,d$. Parallel bases give $b/2=d/3$. The equal legs give $16+b^2=9+d^2$. Hence $d^2-b^2=7$ and $(b+d)^2=35$. Adding the two triangles on $AC$ gives area $3\sqrt{35}$, choice C.`
    },
    "r-three": {
      kind: "practice", slug: "1984-aime-3", answer: "144",
      solution: String.raw`Each small triangle is similar to the whole. Its height from $P$ to a side, divided by the corresponding full altitude, equals its length scale. That same fraction is the share of the total area taken by the triangle with apex $P$ and the entire side as base. Those three shares add to one. If the total area is $K$, then

$$\frac{2+3+7}{\sqrt K}=1,$$

so $K=144$. Adding $4,9,49$ directly would miss the parallelograms.`
    },
    "r-units": {
      kind: "practice", slug: "1984-ahsme-27", prompt: "Enter the letter of your choice.", answer: "C",
      solution: String.raw`For $x=AC>1$, projection in the right triangle gives $BC=x^2$ since $FC=1$. Meanwhile $AD=x-1$, so $AB^2=1-(x-1)^2$. A second expression is $AB^2=x^4-x^2$. Thus $x^4=2x$, forcing $x=\sqrt[3]2$, choice C. It lies between $1$ and $2$, as needed for $0<AD<BD$.`
    },
    "r-oblique": {
      kind: "practice", slug: "2025-aime-i-2", answer: "588",
      solution: String.raw`Take $A$ as origin and use vectors $AD,AF$ as the two unit steps. In these oblique coordinates $D,E,B$ have first coordinates $1,5,7$ and $F,G,C$ have second coordinates $1,5,7$. All determinant areas acquire the same scale factor. The area of $DEGF$ in these units is $(25-1)/2=12$, so one unit of area is $24$.

Point reflections give $M=(-1,2)$ and $N=(10,-5)$. The successive nonzero determinants for $AFNBCEM$ are $-10,35,49,-35,10$. Their sum is $49$, so the area is $24\cdot49/2=588$. The negative terms subtract the indentations in the boundary.`
    },
    "r-altitudes": {
      kind: "practice", slug: "1999-hmmt-february-geometry-5", answer: "105/4",
      solution: String.raw`Use $NE$ as the horizontal base. Put $N=(0,0)$, $A=(7,0)$, $E=(10,0)$, $X=(7,4)$ and $B=(7,b)$. Now $EX\perp NB$, so $(-3,4)\cdot(7,b)=0$ gives $b=21/4$. The area is $10b/2=105/4$. The unused length checks the model: $NB=35/4$, so the projection of $NE$ onto $NB$ is $70/(35/4)=8$, exactly $NS$.`
    },
    "h-products": {
      kind: "practice", slug: "1982-ahsme-24", prompt: "Enter the letter of your choice.", answer: "A",
      hints: [String.raw`Which products can each of the three vertices see?`],
      solution: String.raw`Each side has length $16$. At $A$, power gives $AH(AH+7)=2\cdot15$, so $AH=3$ since $-10$ is inadmissible. Thus $BJ=6$ and $BH=13$. Put $BD=x$, $BE=y$. Power at $B$ and $C$ gives

$$xy=78,\qquad (16-x)(16-y)=14.$$

Thus $x+y=20$, and $DE^2=(x+y)^2-4xy=88$. Both roots $10\pm\sqrt{22}$ lie on the side. The distance is $2\sqrt{22}$, choice A.`
    },
    "h-second": {
      kind: "practice", slug: "2025-hmmt-february-geometry-5", answer: "sqrt(23)-2sqrt(3)",
      hints: [String.raw`What locus does $P$ trace when only the angle at $P$ is fixed?`, String.raw`Where does the midpoint of $AX$ go when distances from $A$ double?`],
      solution: String.raw`The angle at $P$ suggests a circle, but $A$ and $P$ are on the same side of $BC$, so the original circumcircle cannot do the job. Reflect $A$ and the circumcenter $O$ across $BC$. The reflected vertex sees $BC$ at $60^\circ$ from the other side. Thus $P$ is on the reflected circle with center $T$ by supplementary angles ({{ref:fig:second}}).

{{fig:second}}

The circumradius is $R=6/\sqrt3=2\sqrt3$. The altitude is $3R/2$, so $O$ is the midpoint of $AT$. The perpendicular from $O$ to $AX$ bisects the chord. Doubling about $A$ sends that perpendicular to the line through $T$ perpendicular to $AX$ at $X$. But $\angle AXP=90^\circ$ too. This puts $T,P,X$ on one line.

Now $TX=\sqrt{(2R)^2-25}=\sqrt{23}>R$. Moving from $T$ toward $X$ is the only direction that approaches the interior of $ABC$, since $T$ is below the base and $X$ is on the other side of the horizontal through $T$. The first intersection with the reflected circle has $TP=R$, so $XP=\sqrt{23}-2\sqrt3$.

Check that the resulting point is inside. With the base horizontal, take $A=(0,3\sqrt3)$, $T=(0,-\sqrt3)$. The projection of the unit direction $TX$ onto $TA$ is $\sqrt{23}/(4\sqrt3)$, so $P$ has height $\sqrt{23}/2-\sqrt3>0$ and horizontal distance $5/2$ from the axis. At that distance the side has height $\sqrt3/2$, greater than the height of $P$ because $23<27$.`
    },
    "h-squares": {
      kind: "practice", slug: "1987-aime-15", answer: "462",
      hints: [String.raw`Which smaller triangle has a side on the top edge of the tilted square?`, String.raw`What stays the same when the base of the large right triangle changes?`],
      solution: String.raw`Write $a,b$ for the legs, $c$ for the hypotenuse and $s=a+b$. In the first picture the square has side $21$. The hypotenuse meets the axes at distances $a,b$ from the right angle, so its point $(21,21)$ gives $21/a+21/b=1$. Hence $ab=21s$ and $c^2=s^2-42s$.

In the second picture take $c$ as the base. The altitude is $h=ab/c$. At height $x$ the parallel section has length $c(1-x/h)$ by similarity. For the square this equals $x$, so

$$x=\frac{ch}{c+h}=\frac{21c}{s-21}.$$

Now $x^2=440$, while $c^2=(s-21)^2-441$. Substitution leaves

$$440=441-\frac{441^2}{(s-21)^2}.$$

Both legs exceed $21$, so $s=21+441=462$. The sum and product give distinct positive legs since $s^2-84s>0$ and $21s>0$.`
    },
    "h-isosceles": {
      kind: "practice", slug: "2014-arml-individual-8", answer: "sqrt(6)/4",
      hints: [String.raw`Which two angles add up to the exterior angle at $D$?`],
      solution: String.raw`Write $\angle A=t$. The exterior angle at $D$ gives $2t=t+\angle ABD$, so $BD=AD=1$. Since $BC=DC=2$, the cosine law in $BDC$ gives $\cos(2t)=(1+4-4)/4=1/4$. Then $\sin^2 t=3/8$ by the double-angle identity (A2.17.1). The positive answer is $\sqrt6/4$. The triangle with sides $1,2,2$ exists, and extending $CD$ by $1$ gives the required equal base angles.`
    },
    "h-third": {
      kind: "practice", slug: "2006-hmmt-february-geometry-8", answer: "3/8",
      hints: [String.raw`How are the angles at $A$ and $D$ of triangle $ADC$ related?`],
      solution: String.raw`Let $\angle BAD=t$, where $0<t<30^\circ$. In {{ref:fig:third}}, $\angle DAC=2t$ and the exterior angle $\angle ADC=90^\circ+t$. The sine law uses the two given lengths directly:

$$\frac{1}{\sin 2t}=\frac{2}{\cos t}.$$

{{fig:third}}

Since $\cos t>0$, this gives $\sin t=1/4$. One could now expand $\sin 3t$ to get $BC$. A shorter calculation uses $AD$: the same sine law gives $AD=2\cos(3t)/\cos t$. From $\cos(3t)=\cos t(1-4\sin^2 t)$ (A2.17.3), $AD=3/2$. Thus $BD=AD\sin t=3/8$. The value fixes a unique acute $t$ in range. Indeed $2\sin 3t=11/8=BD+1$.`
    },
    "h-chords": {
      kind: "practice", slug: "1983-aime-14", answer: "130",
      hints: [String.raw`What special role does $P$ play on $QR$?`, String.raw`What happens to a circle when every point on it takes the same half-turn?`],
      solution: String.raw`Call the centers $U,V$ with $UP=6$ and $VP=8$. A half-turn about $P$ sends $R$ to $Q$ and $V$ to $W$. So $PQ$ is the common chord of the circles centered at $U$ and $W$ ({{ref:fig:half}}).

{{fig:half}}

In triangle $UVW$, $UP$ is a median. The median identity (G2.5.5) gives

$$UW^2=2(6^2+8^2)-12^2=56.$$

Along the line of centers, the perpendicular bisector of $PQ$ meets $UW$ at $H$. Subtracting the two right-triangle equations gives

$$UH=\frac{56+36-64}{2\sqrt{56}}
=\frac{14}{\sqrt{56}}.$$

This lies between $0$ and $UW$. Therefore $PQ^2=4(36-UH^2)=130$. Since $2<\sqrt{56}<14$, the transformed circles meet twice. The other intersection really does give a distinct $Q$, and the half-turn recovers $R$ on the original circle.`
    }
  },
  review: { title: "Review Problems", items: ["r-perimeter","r-square","r-corner","r-extend","r-project","r-medians","r-cross","r-trapezoid","r-pair","r-three","r-units","r-oblique","r-altitudes"] },
  challenge: { title: "Challenge Problems", items: ["h-products","h-second","h-squares","h-isosceles","h-third","h-chords"] },
  marks: { hard: ["p-ten", "p-tracks", "p-threshold"] }
};
