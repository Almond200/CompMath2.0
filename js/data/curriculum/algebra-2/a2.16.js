// New curriculum, Algebra II, Chapter A2.16: Trigonometric Identities I (algebra-2/A2.16).
// Written to curriculum/AUTHORING-STANDARD.md from curriculum/packets/A2.16.md (batch plan:
// curriculum/batches/B11-trigonometry-i.md). Markup as in geometry-2/g2.02.js; proof problems have `proof: true`.
// Every number is checked by tools/curriculum/verify/a2_16.py; the figures by figures/a2_16.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["algebra-2/A2.16"] = {
  title: "Trigonometric Identities I",
  opening: {
    body: String.raw`A wheel of radius $1$ turns about its center. A marker on the rim starts level with the center, on the right, and the wheel turns counterclockwise. After $40^\circ$ of turning the marker is $\sin40^\circ$ above the center, by the unit quarter circle of Section A2.15.1. After $140^\circ$ it is again $\sin40^\circ$ above the center, on the other side, by symmetry; after $220^\circ$ it is $\sin40^\circ$ below. After $400^\circ$ it is exactly where it was at $40^\circ$. The height is a function of the angle turned, defined for every angle, positive or negative, and the sine of Chapter A2.15 is its first quarter.

{{item:open-wheel}}

This chapter defines that function and its companions for every angle and works out how they behave when angles are added. Section A2.16.1 measures angles as rotations, of any size and either sign, in degrees and in radians. Section A2.16.2 defines sine, cosine and tangent through the unit circle and reads off their signs. Section A2.16.3 collects the identities between the functions of one angle, and the reduction formulas, which bring any angle back to an acute one. Sections A2.16.4–A2.16.6 prove the formulas for $\sin(\alpha\pm\beta)$, $\cos(\alpha\pm\beta)$ and $\tan(\alpha\pm\beta)$ and use them forwards and backwards. Sections A2.16.7 and A2.16.8 apply them: a sum $a\sin x+b\cos x$ with special coefficients becomes a single shifted sine, and two equations in two angles give the cosine of their difference. Section A2.16.9 (optional) bounds trigonometric expressions in an angle or in a triangle.

### What you need

- The six ratios of an acute angle, the special values and the Pythagorean identities (A2.15).
- Arcs and sectors (G1.7); the distance formula and rotations about the origin (G1.8).
- Periodic, odd and even functions (A2.5).
- Quadratic equations and Vieta's formulas (A1.5); AM–GM and power means (A2.11, A2.12.3), for Section A2.16.9.`
  },
  sections: {
    "A2.16.1": {
      body: String.raw`In this chapter an angle is a rotation. A ray turns about its endpoint, the __vertex__, from an __initial side__ to a __terminal side__. Turning counterclockwise gives a __positive angle__ and turning clockwise a __negative angle__, and the amount of turning is not limited: a ray that makes two and a half turns counterclockwise has turned through $900^\circ$.

An angle is in __standard position__ when its vertex is the origin and its initial side is the positive $x$-axis. It then lies in the quadrant that contains its terminal side: $140^\circ$ lies in Quadrant II and $-60^\circ$ in Quadrant IV. An angle whose terminal side lies on an axis, such as $90^\circ$ or $-180^\circ$, is a __quadrantal angle__ and lies in no quadrant.

__Coterminal angles.__ Angles in standard position with the same terminal side are __coterminal__. A full turn brings the ray back to where it was, so the angles coterminal with $\theta$ are exactly the angles $\theta+360^\circ k$ for integers $k$. Every angle is coterminal with exactly one angle in $[0^\circ,360^\circ)$, found by adding or subtracting a multiple of $360^\circ$. For example, $1000^\circ=2\cdot360^\circ+280^\circ$ ends in Quadrant IV, and $-1000^\circ=-3\cdot360^\circ+80^\circ$ ends in Quadrant I.

{{item:c-cot}}

__Radians.__ Degrees divide a turn into $360$ equal parts, a choice made for convenience. The __radian__ measure comes from the circle itself. Draw a circle of radius $r$ about the vertex; the angle cuts off an arc of length $s$, and the angle measures $\theta=\dfrac sr$ radians. The ratio does not depend on $r$, because the arcs that one angle cuts off on circles of different radii are proportional to the radii (G1.7). One radian is the angle whose arc is as long as the radius ({{ref:fig:rad}}), and a full turn, whose arc is the whole circumference $2\pi r$, is $2\pi$ radians:
$$360^\circ=2\pi,\qquad180^\circ=\pi,\qquad1=\frac{180^\circ}\pi\approx57.3^\circ.$$
A radian measure is written as a plain number: $\sin2$ is the sine of $2$ radians, and the sine of $2$ degrees is written $\sin2^\circ$. The common angles are $30^\circ=\frac\pi6$, $45^\circ=\frac\pi4$, $60^\circ=\frac\pi3$, $90^\circ=\frac\pi2$, $180^\circ=\pi$ and $270^\circ=\frac{3\pi}2$, and in radians coterminal angles differ by $2\pi k$.

{{fig:rad}}

:::theorem thm-arc | Arc length and sector area | ; radian measure
On a circle of radius $r$, a central angle of $\theta$ radians, $0<\theta\le2\pi$, cuts off an arc of length $r\theta$ and a sector of area $\frac12r^2\theta$.
:::

__Proof.__ The arc length is the definition of radian measure. The sector is the same fraction $\frac\theta{2\pi}$ of the disk as its arc is of the circumference (G1.7), so its area is $\frac\theta{2\pi}\cdot\pi r^2=\frac12r^2\theta$. $\square$

In degrees the same facts read $\frac{\pi r\theta}{180}$ and $\frac{\pi r^2\theta}{360}$. Radians remove the conversion factor, which is why calculus measures angles in radians.

{{item:ex-sector}}

{{item:ex-clock}}

### Practice

{{item:pp-seg}}

{{item:pp-hmmt10}}

{{item:pp-ahsme86}}`
    },
    "A2.16.2": {
      body: String.raw`In Section A2.15.1 an acute angle $\theta$ put the point $(\cos\theta,\sin\theta)$ on the unit circle. The definition for every angle keeps that picture and lets the ray turn as far as it likes.

:::definition def-trig | Sine, cosine and tangent of any angle | ; sine and cosine of any angle
Let the terminal side of an angle $\theta$ in standard position meet the unit circle at $P=(x,y)$. Then
$$\cos\theta=x,\quad\sin\theta=y,\quad\tan\theta=\frac yx\ \ (x\ne0).$$
The reciprocals are $\sec\theta=\frac1x$ $(x\ne0)$, $\csc\theta=\frac1y$ $(y\ne0)$ and $\cot\theta=\frac xy$ $(y\ne0)$.
:::

For an acute angle, $P$ is the point of the unit quarter circle and these are the ratios of Chapter A2.15, so nothing old changes. The angle may be measured in degrees or in radians: $\sin90^\circ=\sin\frac\pi2=1$. The tangent is the slope of the terminal side, so it is undefined exactly when that side is vertical, at $90^\circ+180^\circ k$. Coterminal angles have the same point $P$, so
$$\sin\left(\theta+360^\circ k\right)=\sin\theta,\qquad\cos\left(\theta+360^\circ k\right)=\cos\theta$$
for every integer $k$: in the language of Section A2.5.5, sine and cosine are periodic with period $360^\circ$, or $2\pi$.

{{fig:circle}}

__Any point of the terminal side.__ If $(x,y)\ne(0,0)$ is any point of the terminal side and $r=\sqrt{x^2+y^2}$, then $\left(\frac xr,\frac yr\right)$ lies on the same ray at distance $1$ from $O$, so it is $P$. Hence
$$\cos\theta=\frac xr,\qquad\sin\theta=\frac yr,\qquad\tan\theta=\frac yx.$$

__Signs.__ The signs of $x$ and $y$ in each quadrant give the signs of the functions:

| Quadrant | $\sin\theta$ | $\cos\theta$ | $\tan\theta$ |
|---|---|---|---|
| I | $+$ | $+$ | $+$ |
| II | $+$ | $-$ | $-$ |
| III | $-$ | $-$ | $+$ |
| IV | $-$ | $+$ | $-$ |

At the quadrantal angles $P$ is $(1,0)$, $(0,1)$, $(-1,0)$ or $(0,-1)$: for instance $\cos180^\circ=-1$ and $\sin270^\circ=-1$, while $\tan90^\circ$ is undefined.

__The reference angle.__ When $\theta$ is not quadrantal, the acute angle $\theta'$ between its terminal side and the $x$-axis is its __reference angle__. The perpendicular from $P$ to the $x$-axis makes a right triangle with hypotenuse $1$ and the angle $\theta'$ at $O$ ({{ref:fig:circle}}), so $|x|=\cos\theta'$ and $|y|=\sin\theta'$. Each function of $\theta$ is therefore the same function of $\theta'$ up to sign, and the quadrant decides the sign. For example, $150^\circ$ has reference angle $30^\circ$ and lies in Quadrant II, so $\sin150^\circ=\frac12$, $\cos150^\circ=-\frac{\sqrt3}2$ and $\tan150^\circ=-\frac{\sqrt3}3$.

__Ranges.__ Since $x^2+y^2=1$, both coordinates lie in $[-1,1]$, and each value $c$ in $[-1,1]$ is taken, at the points $\left(c,\pm\sqrt{1-c^2}\right)$ and $\left(\pm\sqrt{1-c^2},c\right)$. So sine and cosine both have range $[-1,1]$. The tangent, a slope, takes every real value.

{{item:c-point}}

{{item:ex-sign}}

{{item:ex-ahsme98}}

### Practice

{{item:pp-val}}

{{item:p-ahsme58}}

{{item:p-amc06}}`
    },
    "A2.16.3": {
      body: String.raw`Because $P=(\cos\theta,\sin\theta)$ lies on the unit circle, the identities of Section A2.15.4 hold for every angle.

:::theorem thm-pyth | The same-angle identities | the Pythagorean identities
For every angle $\theta$, wherever the functions involved are defined,
$$\begin{gathered}\sin^2\theta+\cos^2\theta=1,\qquad\tan\theta\cot\theta=1,\\1+\tan^2\theta=\sec^2\theta,\qquad1+\cot^2\theta=\csc^2\theta,\\\tan\theta=\frac{\sin\theta}{\cos\theta},\qquad\cot\theta=\frac{\cos\theta}{\sin\theta}.\end{gathered}$$
:::

__Proof.__ The point $(\cos\theta,\sin\theta)$ is at distance $1$ from $O$, which is the first identity. Dividing it by $\cos^2\theta$, where $\cos\theta\ne0$, or by $\sin^2\theta$, where $\sin\theta\ne0$, gives the next two. The quotients are the definitions. $\square$

An identity decides the size of a value from another value, never its sign: $\sin\theta=\frac35$ gives $\cos\theta=\pm\frac45$, and only the quadrant chooses. Two devices of Section A2.15.4 return with a sign attached. The product $(\sec\theta-\tan\theta)(\sec\theta+\tan\theta)=\sec^2\theta-\tan^2\theta=1$ turns either factor into the other. And $(\sin\theta+\cos\theta)^2=1+2\sin\theta\cos\theta$ gives $\sin\theta\cos\theta$ from $\sin\theta+\cos\theta$, but gives $\sin\theta+\cos\theta$ from $\sin\theta\cos\theta$ only up to sign. Since $2|\sin\theta\cos\theta|\le\sin^2\theta+\cos^2\theta=1$, also $|\sin\theta\cos\theta|\le\frac12$ and $|\sin\theta+\cos\theta|\le\sqrt2$.

__Symmetries of the circle.__ Each symmetry of the unit circle relates the functions at two angles ({{ref:fig:sym}}). Let $P=(x,y)$ be the point at angle $\theta$.

- Reflection in the $x$-axis fixes the positive $x$-axis and reverses the sense of turning, so it carries the terminal side of $\theta$ to that of $-\theta$: the point at $-\theta$ is $(x,-y)$.
- Reflection in the $y$-axis swaps the two halves of the $x$-axis and reverses the sense of turning, so it carries the side at $\theta$ to the side at $180^\circ-\theta$: that point is $(-x,y)$.
- The half-turn about $O$ adds $180^\circ$ to every angle: the point at $180^\circ+\theta$ is $(-x,-y)$.
- The quarter-turn about $O$ adds $90^\circ$: the point at $90^\circ+\theta$ is $(-y,x)$ (G1.8).
- Reflection in the line $y=x$ swaps the positive $x$- and $y$-axes and reverses the sense of turning, so it carries the side at $\theta$ to the side at $90^\circ-\theta$: that point is $(y,x)$.

{{fig:sym}}

:::theorem thm-red | Reduction formulas | the reduction formulas
For every angle $\theta$ and integer $k$, the sine, cosine and tangent of $-\theta$, $180^\circ\pm\theta$, $90^\circ\pm\theta$ and $\theta+360^\circ k$ are given by the table below, wherever the tangents are defined.
:::

| Angle | sine | cosine | tangent |
|---|---|---|---|
| $-\theta$ | $-\sin\theta$ | $\cos\theta$ | $-\tan\theta$ |
| $180^\circ-\theta$ | $\sin\theta$ | $-\cos\theta$ | $-\tan\theta$ |
| $180^\circ+\theta$ | $-\sin\theta$ | $-\cos\theta$ | $\tan\theta$ |
| $90^\circ-\theta$ | $\cos\theta$ | $\sin\theta$ | $\cot\theta$ |
| $90^\circ+\theta$ | $\cos\theta$ | $-\sin\theta$ | $-\cot\theta$ |
| $\theta+360^\circ k$ | $\sin\theta$ | $\cos\theta$ | $\tan\theta$ |

__Proof.__ Each row reads off the coordinates of a point above. For instance, the point at $180^\circ-\theta$ is $(-x,y)$, so its cosine is $-x=-\cos\theta$ and its sine is $y=\sin\theta$; the tangent is their quotient. The last row is coterminality. $\square$

In radians, replace $180^\circ$ by $\pi$, $90^\circ$ by $\frac\pi2$ and $360^\circ$ by $2\pi$. Three consequences are worth naming.

- __Parity.__ Cosine is even, and sine and tangent are odd (A2.5.2).
- __Periods.__ Sine and cosine have least period $360^\circ$: sine equals $1$ only at $90^\circ+360^\circ k$, so no shorter shift preserves it, and cosine is sine shifted by $90^\circ$. The tangent has the shorter period $180^\circ$, by the third row, and it is increasing on $\left(-90^\circ,90^\circ\right)$: Section A2.15.3 proves this on $\left(0^\circ,90^\circ\right)$, $\tan0^\circ=0$, and the tangent is odd. So $\tan u=\tan v$ exactly when $u-v$ is a multiple of $180^\circ$.
- __The procedure.__ To evaluate a function at any angle, add or subtract a multiple of $360^\circ$, then use the table to reach the reference angle. The size of the answer is the value at the reference angle; its sign comes from the quadrant.

{{item:c-red}}

{{item:c-tanper}}

{{item:ex-umd00}}

{{item:ex-hmmt98}}

{{item:ex-ahsme78}}

__Sums over a period.__ A sum of values at equally spaced angles that run through whole turns often cancels by the symmetries: $\cos\theta+\cos\left(180^\circ-\theta\right)=0$ and $\sin\theta+\sin\left(180^\circ+\theta\right)=0$. A long sum then reduces to its last, incomplete period.

### Practice

{{item:pp-cyc}}

{{item:p-umd12}}

{{item:p-lehigh25}}

{{item:p-amc21}}

{{item:pp-six}}`
    },
    "A2.16.4": {
      body: String.raw`The sine of a sum is not the sum of the sines: $\sin\left(30^\circ+60^\circ\right)=1$, while $\sin30^\circ+\sin60^\circ=\frac{1+\sqrt3}2$. So the rule must mix the sines with the cosines, and there is a natural place where the sines and cosines of two angles meet: two points of the unit circle, and the distance between them.

{{item:c-chord}}

The chord depends only on the angle between the two radii. Turning the whole picture about $O$ moves $P$ and $Q$ together and keeps $PQ$, so any two points $60^\circ$ apart are $1$ apart. The distance formula sees the same chord through coordinates instead:
$$\begin{aligned}PQ^2&=\left(\cos100^\circ-\cos40^\circ\right)^2\\&\qquad+\left(\sin100^\circ-\sin40^\circ\right)^2\\&=2-2\bigl(\cos100^\circ\cos40^\circ\\&\qquad\quad+\sin100^\circ\sin40^\circ\bigr),\end{aligned}$$
after expanding and using $\sin^2+\cos^2=1$ for each angle. Since $PQ^2=1$, the expression in parentheses is $\frac12$, which is $\cos60^\circ$:
$$\begin{aligned}&\cos100^\circ\cos40^\circ+\sin100^\circ\sin40^\circ\\&\quad=\cos\left(100^\circ-40^\circ\right).\end{aligned}$$
None of the four values on the left is special, yet the combination is. The proof below makes the same comparison with letters in place of $100^\circ$ and $40^\circ$, and a rotation in place of the equilateral triangle.

:::lemma thm-dist | The cosine of a difference | the cosine difference formula
For all angles $\alpha$ and $\beta$,
$$\cos(\alpha-\beta)=\cos\alpha\cos\beta+\sin\alpha\sin\beta.$$
:::

__Proof.__ Let $P=(\cos\alpha,\sin\alpha)$ and $Q=(\cos\beta,\sin\beta)$ ({{ref:fig:dist}}). By the distance formula and $\sin^2+\cos^2=1$, used twice,
$$\begin{aligned}PQ^2&=(\cos\alpha-\cos\beta)^2+(\sin\alpha-\sin\beta)^2\\&=2-2(\cos\alpha\cos\beta+\sin\alpha\sin\beta).\end{aligned}$$
Now rotate the plane about $O$ through $-\beta$. A rotation keeps distances (G1.8); it carries $Q$ to $Q'=(1,0)$ and $P$ to the point $P'$ at angle $\alpha-\beta$. So
$$\begin{aligned}PQ^2=P'Q'^2&=\left(\cos(\alpha-\beta)-1\right)^2+\sin^2(\alpha-\beta)\\&=2-2\cos(\alpha-\beta).\end{aligned}$$
Comparing the two expressions for $PQ^2$ proves the lemma. $\square$

The proof never asks where $P$ and $Q$ lie, so the lemma holds for all angles, in any quadrant and of any size.

{{fig:dist}}

:::theorem thm-sin | Sine of a sum and of a difference | the sine addition formula
For all angles $\alpha$ and $\beta$,
$$\begin{gathered}\sin(\alpha+\beta)=\sin\alpha\cos\beta+\cos\alpha\sin\beta,\\\sin(\alpha-\beta)=\sin\alpha\cos\beta-\cos\alpha\sin\beta.\end{gathered}$$
:::

__Proof.__ By the complementary reduction formulas ({{ref:thm-red}}) and the lemma,
$$\begin{aligned}\sin(\alpha+\beta)&=\cos\left(\left(90^\circ-\alpha\right)-\beta\right)\\&=\cos\left(90^\circ-\alpha\right)\cos\beta\\&\qquad+\sin\left(90^\circ-\alpha\right)\sin\beta\\&=\sin\alpha\cos\beta+\cos\alpha\sin\beta.\end{aligned}$$
Replacing $\beta$ by $-\beta$, with $\cos(-\beta)=\cos\beta$ and $\sin(-\beta)=-\sin\beta$, gives the second formula. $\square$

__Forwards.__ The formula makes new exact values from old ones. For example,
$$\begin{aligned}\sin105^\circ&=\sin60^\circ\cos45^\circ+\cos60^\circ\sin45^\circ\\&=\frac{\sqrt3}2\cdot\frac{\sqrt2}2+\frac12\cdot\frac{\sqrt2}2=\frac{\sqrt6+\sqrt2}4,\end{aligned}$$
the value Section A2.15.2 found for $\cos15^\circ=\sin75^\circ=\sin105^\circ$ by a construction. With $\beta=\alpha$ the formula gives $\sin2\alpha=2\sin\alpha\cos\alpha$, which Section A2.17.1 develops.

__Backwards.__ An expression of the form $\sin a\cos b\pm\cos a\sin b$ is a single sine, and recognizing that form is half the use of the formula. Often a reduction formula must first turn a cosine into a sine, or the reverse.

{{item:c-sin}}

{{item:ex-ahsme83}}

{{item:ex-amc26}}

### Practice

{{item:pp-rev}}

{{item:p-amc18}}

{{item:p-umd18}}

{{item:pp-120}}`
    },
    "A2.16.5": {
      body: String.raw`:::theorem thm-cos | Cosine of a sum and of a difference | the cosine addition formula
For all angles $\alpha$ and $\beta$,
$$\begin{gathered}\cos(\alpha+\beta)=\cos\alpha\cos\beta-\sin\alpha\sin\beta,\\\cos(\alpha-\beta)=\cos\alpha\cos\beta+\sin\alpha\sin\beta.\end{gathered}$$
:::

__Proof.__ The second formula is {{ref:thm-dist}}. Replacing $\beta$ by $-\beta$ in it gives the first. $\square$

The signs are the usual trap: the cosine of a sum has a minus sign. A check at $\alpha=\beta=45^\circ$: $\cos90^\circ=\frac12-\frac12=0$.

__Forwards and backwards.__ $\cos75^\circ=\cos45^\circ\cos30^\circ-\sin45^\circ\sin30^\circ=\frac{\sqrt6-\sqrt2}4$, and $\cos15^\circ=\cos\left(45^\circ-30^\circ\right)=\frac{\sqrt6+\sqrt2}4$, the values of Section A2.15.2. Read backwards, $\cos a\cos b-\sin a\sin b$ is $\cos(a+b)$ and $\cos a\cos b+\sin a\sin b$ is $\cos(a-b)$.

__A product.__ Multiplying the two formulas and using $\sin^2=1-\cos^2$,
$$\begin{aligned}&\cos(\alpha+\beta)\cos(\alpha-\beta)\\&\quad=\cos^2\alpha\cos^2\beta-\sin^2\alpha\sin^2\beta\\&\quad=\cos^2\alpha\left(1-\sin^2\beta\right)-\left(1-\cos^2\alpha\right)\sin^2\beta\\&\quad=\cos^2\alpha-\sin^2\beta.\end{aligned}$$
The same computation with the sine formulas gives $\sin(\alpha+\beta)\sin(\alpha-\beta)=\sin^2\alpha-\sin^2\beta$.

__Rotations.__ The formulas also say what a rotation does to coordinates.

:::theorem thm-rot | Rotating a point | the rotation formula
Rotating the point $(x,y)$ about the origin through the angle $\theta$ gives the point
$$\left(x\cos\theta-y\sin\theta,\ x\sin\theta+y\cos\theta\right).$$
:::

__Proof.__ The origin stays fixed, and the formula gives $(0,0)$ for it. Otherwise write $(x,y)=(r\cos\varphi,r\sin\varphi)$, where $r=\sqrt{x^2+y^2}$ and $\varphi$ is an angle whose terminal side passes through the point (A2.16.2). The rotation keeps the distance $r$ and turns the angle to $\varphi+\theta$, so the image is
$$\begin{aligned}&\left(r\cos(\varphi+\theta),\ r\sin(\varphi+\theta)\right)\\&\quad=\bigl(r\cos\varphi\cos\theta-r\sin\varphi\sin\theta,\\&\qquad\quad r\sin\varphi\cos\theta+r\cos\varphi\sin\theta\bigr),\end{aligned}$$
which is $\left(x\cos\theta-y\sin\theta,\ y\cos\theta+x\sin\theta\right)$. $\square$

For $\theta=90^\circ$ the formula gives $(-y,x)$, the quarter-turn of Chapter G1.8.

{{item:c-cos}}

{{item:ex-cos}}

{{item:ex-rot}}

### Practice

{{item:p-ahsme84}}

{{item:pp-ang}}

{{item:pp-prod}}`
    },
    "A2.16.6": {
      body: String.raw`:::theorem thm-tan | Tangent of a sum and of a difference | the tangent addition formula
If $\tan\alpha$, $\tan\beta$ and $\tan(\alpha\pm\beta)$ are defined, then
$$\tan(\alpha\pm\beta)=\frac{\tan\alpha\pm\tan\beta}{1\mp\tan\alpha\tan\beta}.$$
:::

__Proof.__ Divide the sine formula by the cosine formula, then divide the numerator and the denominator by $\cos\alpha\cos\beta$, which is not $0$:
$$\begin{aligned}\tan(\alpha+\beta)&=\frac{\sin\alpha\cos\beta+\cos\alpha\sin\beta}{\cos\alpha\cos\beta-\sin\alpha\sin\beta}\\&=\frac{\tan\alpha+\tan\beta}{1-\tan\alpha\tan\beta}.\end{aligned}$$
The new denominator is $\dfrac{\cos(\alpha+\beta)}{\cos\alpha\cos\beta}$, which is not $0$ because $\tan(\alpha+\beta)$ is defined. For the difference, replace $\beta$ by $-\beta$; the tangent is odd. $\square$

If $\tan\alpha\tan\beta=1$, then $\cos(\alpha+\beta)=0$: the angle $\alpha+\beta$ is $90^\circ+180^\circ k$ and its tangent is undefined.

__Forwards and backwards.__ $\tan15^\circ=\tan\left(45^\circ-30^\circ\right)=\dfrac{1-\frac{\sqrt3}3}{1+\frac{\sqrt3}3}=\dfrac{3-\sqrt3}{3+\sqrt3}=2-\sqrt3$, as Section A2.15.2 found by construction. Read backwards, with $\tan45^\circ=1$ and $\tan60^\circ=\sqrt3$,
$$\begin{gathered}\frac{1+\tan x}{1-\tan x}=\tan\left(45^\circ+x\right),\\\frac{\sqrt3-\tan x}{1+\sqrt3\tan x}=\tan\left(60^\circ-x\right).\end{gathered}$$

__Pairs that add to $45^\circ$.__ If $\alpha+\beta=45^\circ$, then $\tan\alpha+\tan\beta=1-\tan\alpha\tan\beta$, which rearranges to
$$(1+\tan\alpha)(1+\tan\beta)=2.$$

__The angle between two lines.__ A line that is not vertical makes an __angle of inclination__ $\alpha$, $0^\circ\le\alpha<180^\circ$, with the positive $x$-direction, and its slope is $\tan\alpha$, since the tangent is the slope of the terminal side. Let two lines have inclinations $\alpha>\beta$ and slopes $m_1=\tan\alpha$ and $m_2=\tan\beta$. They meet at the angle $\alpha-\beta$, measured from the second line to the first ({{ref:fig:lines}}: in triangle $ABP$ the exterior angle at $A$ is $\alpha=\beta+\angle APB$), and its supplement. So, when $m_1m_2\ne-1$,
$$\tan(\alpha-\beta)=\frac{m_1-m_2}{1+m_1m_2},$$
and the acute angle $\varphi$ between the lines has $\tan\varphi=\left|\dfrac{m_1-m_2}{1+m_1m_2}\right|$. When $m_1m_2=-1$, the angle $\alpha-\beta$ is $90^\circ$ and the lines are perpendicular.

{{fig:lines}}

{{item:c-tan}}

{{item:ex-aime86}}

{{item:ex-ahsme85}}

{{item:ex-aime88}}

### Practice

{{item:p-amc23}}

{{item:p-amc20}}

{{item:p-duke18}}

{{item:p-umd24}}`
    },
    "A2.16.7": {
      body: String.raw`The sum formulas read backwards turn a combination of a sine and a cosine of one angle into a single function. Since $\cos60^\circ=\frac12$ and $\sin60^\circ=\frac{\sqrt3}2$,
$$\begin{aligned}\tfrac12\sin x+\tfrac{\sqrt3}2\cos x&=\sin x\cos60^\circ+\cos x\sin60^\circ\\&=\sin\left(x+60^\circ\right),\\\tfrac12\sin x+\tfrac{\sqrt3}2\cos x&=\cos x\cos30^\circ+\sin x\sin30^\circ\\&=\cos\left(x-30^\circ\right).\end{aligned}$$
In general, if the coefficients are $\cos\varphi$ and $\sin\varphi$ for one angle $\varphi$, then $\cos\varphi\sin x+\sin\varphi\cos x=\sin(x+\varphi)$. When they are not, take out a factor first. In $\sqrt3\sin x+\cos x$ the factor is $2=\sqrt{\left(\sqrt3\right)^2+1^2}$:
$$\begin{aligned}\sqrt3\sin x+\cos x&=2\left(\tfrac{\sqrt3}2\sin x+\tfrac12\cos x\right)\\&=2\sin\left(x+30^\circ\right).\end{aligned}$$
The factor to take out of $a\sin x+b\cos x$ is $\sqrt{a^2+b^2}$: after dividing by it, the squares of the coefficients add to $1$, so the coefficients are the cosine and the sine of one angle (A2.16.2). This section uses only coefficients for which that angle is special; Section A2.17.6 does the general case. The common ones are
$$\begin{gathered}\sin x\pm\cos x=\sqrt2\sin\left(x\pm45^\circ\right),\\\sqrt3\sin x\pm\cos x=2\sin\left(x\pm30^\circ\right),\\\sin x\pm\sqrt3\cos x=2\sin\left(x\pm60^\circ\right).\end{gathered}$$

Once a combination is a single sine, its range, its largest value and its equations can be read off. For example, $2\sin\left(x+30^\circ\right)$ takes every value in $[-2,2]$ and reaches $2$ exactly when $x+30^\circ=90^\circ+360^\circ k$.

{{item:c-comb}}

{{item:ex-comb}}

The range of a single sine is $[-1,1]$ only when its angle is free to run through a whole turn. When $x$ is restricted, so is the shifted angle, and the extremes must be read on the arc it actually covers.

{{item:ex-range}}

The method needs one angle. It rewrites a sine and a cosine of the same $x$, possibly after the sum formulas have expanded a shifted angle into $\sin x$ and $\cos x$. When the two terms involve independent angles, nothing ties them together, and each can reach its own extreme.

{{item:c-one}}

### Practice

{{item:pp-shift}}

{{item:pp-max}}

{{item:pp-10}}`
    },
    "A2.16.8": {
      body: String.raw`Two equations in two angles rarely require the angles themselves. Squaring and adding brings the Pythagorean identity and the difference formula together:
$$\begin{aligned}&(\cos\alpha+\cos\beta)^2+(\sin\alpha+\sin\beta)^2\\&\quad=2+2(\cos\alpha\cos\beta+\sin\alpha\sin\beta)\\&\quad=2+2\cos(\alpha-\beta).\end{aligned}$$
Geometrically, $(\cos\alpha+\cos\beta,\ \sin\alpha+\sin\beta)$ is the fourth vertex of the rhombus with vertex $O$ and sides $OP$ and $OQ$, where $P$ and $Q$ are the points at $\alpha$ and $\beta$; its distance from $O$ is at most $2$. With minus signs the same computation gives $2-2\cos(\alpha-\beta)$, which is $PQ^2$ in the proof of {{ref:thm-dist}}. Mixing a sine with a cosine gives the sine of a sum:
$$\begin{aligned}&(\sin\alpha+\cos\beta)^2+(\cos\alpha+\sin\beta)^2\\&\quad=2+2\sin(\alpha+\beta).\end{aligned}$$

Two cautions. Squaring loses signs, so a value found this way must be checked against the other conditions: the quadrants, or the angle sum of a triangle. And since no sine or cosine exceeds $1$, a sum of them that reaches its largest possible value forces every term to its extreme.

{{item:c-sys}}

{{item:ex-amc07}}

{{item:ex-ahsme99}}

{{item:ex-amc10}}

### Practice

{{item:pp-three}}

{{item:pp-mix}}

{{item:p-own-sum}}`
    },
    "A2.16.9": {
      body: String.raw`A bound on a trigonometric expression comes from three sources: the ranges, $|\sin x|\le1$ and $|\cos x|\le1$; the identities, which turn an expression in one angle into a function of a single quantity, such as $\tan x$ or $\sin x+\cos x$; and the inequalities of Chapters A2.11 and A2.12, applied to that quantity. In every case the bound is the answer only if some angle attains it, in the stated range or in an actual triangle.

{{item:c-ext}}

{{item:ex-chmmc14}}

{{item:ex-tri}}

### Practice

{{item:p-pumac09}}

{{item:p-lehigh21}}

{{item:p-chmmc18}}`
    }
  },
  close: {
    body: String.raw`### What this chapter established

Sine and cosine are now functions of every angle, read from the unit circle, with signs by quadrant and the reduction formulas to bring any angle back to an acute one. One lemma, the distance between two points of the circle, gave $\cos(\alpha-\beta)$, and from it came the sine, cosine and tangent of every sum and difference, the rotation of a point, the angle between two lines, single-sine forms of $a\sin x+b\cos x$ with special coefficients, and the square-and-add method for two angles.

### Signals to look for

- An angle outside $0^\circ$ to $90^\circ$: subtract whole turns, then use a reduction formula and the signs of the quadrant.
- One value and the quadrant given: the Pythagorean identity gives the size of another value, and the quadrant its sign.
- $15^\circ$, $75^\circ$, $105^\circ$, or any sum or difference of special angles: the addition formulas.
- $\cos a\cos b\mp\sin a\sin b$ or $\sin a\cos b\pm\cos a\sin b$ written out: read the formula backwards as one cosine or sine.
- $\dfrac{\tan a\pm\tan b}{1\mp\tan a\tan b}$, or two slopes and an angle: the tangent of a sum or a difference.
- $a\sin x+b\cos x$ with special coefficients: take out $\sqrt{a^2+b^2}$ and write one sine.
- Two equations in the sines and cosines of two angles: square and add.
- A point turned about the origin: the rotation formula.

### Where this goes next

Chapter A2.17 takes $\beta=\alpha$ and $\beta=-\alpha$ in the sum formulas and derives everything else: the double-, half- and triple-angle formulas, products and sums of sines and cosines, the general auxiliary angle, and telescoping sums and products. Chapter A2.18 draws the graphs and Chapter A2.19 solves equations completely, with the inverse functions. Chapter G2.7 uses Section A2.16.2 for the triangle laws, and Chapter A2.20 writes the rotation formula as multiplication by $\cos\theta+i\sin\theta$.

### Reference cards

- [[reduction-identities]] Bringing any angle back to an acute one, with signs by quadrant.
- [[pythagorean-identities]] $\sin^2\theta+\cos^2\theta=1$ and its relatives, for every angle.
- [[common-angle-values]] The values at the special angles, now in every quadrant.
- [[angle-addition]] The sine, cosine and tangent of a sum or a difference.
- [[angle-between-lines]] The angle between two lines, from their slopes.
- [[harmonic-addition]] Writing $a\sin x+b\cos x$ as a single sine.
- [[square-and-add]] Squaring and adding two equations to remove an angle.`
  },
  items: {
    "open-wheel": {
      kind: "checkpoint",
      q: String.raw`In the wheel above, how high above the center is the marker after the wheel has turned through $210^\circ$? (A negative answer means below the center.)`,
      answer: "-1/2",
      solution: String.raw`Turning a further $180^\circ$ carries a point of the rim to the point diametrically opposite. After $30^\circ$ the marker is $\sin30^\circ=\frac12$ above the center, so after $210^\circ$ it is $\frac12$ below: the height is $-\frac12$.`
    },
    "c-cot": {
      kind: "checkpoint",
      q: String.raw`Find the angle in $[0^\circ,360^\circ)$ coterminal with $-2026^\circ$.`,
      answer: "134",
      solution: String.raw`$-2026^\circ+6\cdot360^\circ=-2026^\circ+2{,}160^\circ=134^\circ$, in Quadrant II. (For comparison, $2026^\circ-5\cdot360^\circ=226^\circ$, in Quadrant III. An angle and its negative are mirror images in the $x$-axis, and indeed $134^\circ+226^\circ=360^\circ$.)`
    },
    "ex-sector": {
      kind: "example",
      problem: String.raw`A sector of a circle has perimeter $20$: two radii and the arc between them. What central angle, in radians, gives the sector the largest possible area, and what is that area?`,
      title: "A sector of largest area",
      solution: String.raw`Let the radius be $r$ and the angle $\theta$ radians ({{ref:fig:ex-sector}}). The arc is $r\theta$ ({{ref:thm-arc}}), so $2r+r\theta=20$ and $r\theta=20-2r$. The area is
$$\frac12r^2\theta=\frac12r(20-2r)=r(10-r)=25-(r-5)^2,$$
which is largest, $25$, at $r=5$. Then $\theta=\frac{20-10}5=2$ radians, a little under $115^\circ$, and this is a genuine sector since $0<2\le2\pi$.

In degrees the area would be $\frac{\pi r^2\theta}{360}$ and the arc $\frac{\pi r\theta}{180}$; the same computation carries the factor $\frac\pi{180}$ along and reaches the angle $\frac{360^\circ}\pi$.

{{fig:ex-sector}}`
    },
    "ex-clock": {
      kind: "example",
      problem: String.raw`Through what angle, in radians and with its sign, does each hand of a clock turn between $4{:}00$ and $6{:}15$?`,
      title: "Signed rotations",
      solution: String.raw`The time is $135$ minutes, or $\frac94$ hours, and clock hands turn clockwise, which is the negative direction. The minute hand makes one turn an hour, so it turns through $-\frac94\cdot2\pi=-\frac{9\pi}2$. The hour hand makes one turn in $12$ hours, so it turns through $-\frac94\cdot\frac{2\pi}{12}=-\frac{3\pi}8$.

Check with coterminal angles: $-\frac{9\pi}2=-2\cdot2\pi-\frac\pi2$, a quarter-turn clockwise after two full turns, and indeed the minute hand moves from the $12$ to the $3$.`
    },
    "pp-hmmt10": {
      kind: "practice",
      slug: "2010-hmmt-february-geometry-1",
      answer: "3pi/7",
      solution: String.raw`The seven points of the star lie on a circle and cut it into $7$ equal arcs of $\frac{2\pi}7$ radians each. Name the points in order around the circle, starting at the upper left, $P_1,P_2,\dots,P_7$. The angle $a$ is formed where the sides $P_1P_4$ and $P_2P_6$ cross, at a point $X$: $a=\angle P_1XP_2$.

Join $P_2P_4$. In triangle $XP_2P_4$ the angle $a$ is an exterior angle, so it is the sum of the angles at $P_2$ and $P_4$. Both are inscribed angles:

- $\angle P_6P_2P_4$ stands on the arc from $P_4$ to $P_6$, two of the seven arcs, so it is $\frac{2\pi}7$.
- $\angle P_1P_4P_2$ stands on the arc from $P_1$ to $P_2$, one of the seven arcs, so it is $\frac\pi7$.

So $a=\frac{2\pi}7+\frac\pi7=\frac{3\pi}7$.`
    },
    "pp-ahsme86": {
      kind: "practice",
      slug: "1986-ahsme-21",
      prompt: "Enter the letter of your choice.",
      answer: "B",
      solution: String.raw`Let the radius be $r$. The line $BD$ passes through $C$, so $\angle ECD=\angle ACB=\theta$ (vertical angles), and the shaded sector has area $\frac12r^2\theta$ ({{ref:thm-arc}}).

The other shaded region is triangle $ABC$ without a sector of the circle that also has angle $\theta$. The tangent $AB$ is perpendicular to the radius $CA$, so $AB=r\tan\theta$ and the triangle has area $\frac12r^2\tan\theta$. The region has area $\frac12r^2\tan\theta-\frac12r^2\theta$.

The two areas are equal exactly when $\tan\theta-\theta=\theta$, that is, $\tan\theta=2\theta$, choice (B). In degrees the sector areas would carry a factor $\frac\pi{180}$, and the condition would not be this simple.`
    },
    "pp-seg": {
      kind: "practice",
      problem: String.raw`A chord of length $6$ is drawn in a circle of radius $6$. Find the area of the smaller of the two regions into which the chord divides the disk.`,
      answer: "6pi-9sqrt(3)", prompt: "Enter the area.",
      solution: String.raw`The chord and the two radii to its ends form an equilateral triangle of side $6$, so the central angle is $\frac\pi3$ ({{ref:fig:pp-seg}}). The sector has area $\frac12\cdot6^2\cdot\frac\pi3=6\pi$ ({{ref:thm-arc}}) and the triangle has area $\frac{\sqrt3}4\cdot36=9\sqrt3$. The region between the chord and the shorter arc is the difference, $6\pi-9\sqrt3\approx3.27$.

{{fig:pp-seg}}`
    },
    "ch-hmmt06": {
      kind: "practice", slug: "2006-hmmt-february-algebra-5",
      hints: [String.raw`How fast does the minute hand gain on the hour hand, on each clock? When do two such turning angles show the same angle between $0^\circ$ and $180^\circ$?`],
      answer: "33", prompt: "Enter the number.",
      solution: String.raw`__The angle shown.__ Let the minute hand be $\varphi$ ahead of the hour hand, measured counterclockwise in the direction the hands run. The angle the clock shows depends only on the terminal side of $\varphi$, and two angles $\varphi$ and $\psi$ show the same angle exactly when the second ray is the first or its mirror image: when $\varphi\equiv\psi$ or $\varphi\equiv-\psi\pmod{360^\circ}$.

__The two clocks.__ Measure time $t$ in minutes from noon. On the correct clock the minute hand gains $6^\circ-0.5^\circ=5.5^\circ$ a minute on the hour hand, so $\varphi=5.5t$; on the slow clock $\psi=2.75t$. The angles agree when
$$2.75t\equiv0\quad\text{or}\quad8.25t\equiv0\pmod{360},$$
that is, when $t$ is a multiple of $\frac{1{,}440}{11}$ or of $\frac{480}{11}$. Every multiple of $\frac{1{,}440}{11}=3\cdot\frac{480}{11}$ is also a multiple of $\frac{480}{11}$, so the times are the multiples of $\frac{480}{11}$ minutes. A day lasts $1{,}440=33\cdot\frac{480}{11}$ minutes, so it contains $33$ of them.`
    },
    "c-point": {
      kind: "checkpoint",
      q: String.raw`The terminal side of $\theta$ passes through $(-5,-12)$. Find $\cos\theta-\sin\theta$.`,
      answer: "7/13",
      solution: String.raw`Here $r=\sqrt{25+144}=13$, so $\cos\theta=-\frac5{13}$ and $\sin\theta=-\frac{12}{13}$. Then $\cos\theta-\sin\theta=\frac{-5+12}{13}=\frac7{13}$.`
    },
    "ex-sign": {
      kind: "example",
      problem: String.raw`An angle $\theta$ has $\sin\theta=\frac23$ and $\tan\theta<0$. Find $\cos\theta$ and $\tan\theta$.`,
      title: "A sign from the quadrant",
      solution: String.raw`The sine is positive in Quadrants I and II, and the tangent is negative in Quadrants II and IV, so $\theta$ is in Quadrant II and $\cos\theta<0$. The point $(\cos\theta,\sin\theta)$ is on the unit circle, so $\cos^2\theta=1-\frac49=\frac59$ and
$$\begin{gathered}\cos\theta=-\frac{\sqrt5}3,\\\tan\theta=\frac{2/3}{-\sqrt5/3}=-\frac2{\sqrt5}=-\frac{2\sqrt5}5.\end{gathered}$$
The square root gave two candidates, $\pm\frac{\sqrt5}3$; the quadrant chose one.`
    },
    "ex-ahsme98": {
      kind: "example", slug: "1998-ahsme-19",
      title: "Points on a circle at a given height",
      solution: String.raw`The point $(5\cos\theta,5\sin\theta)$ runs over the circle of radius $5$ about the origin; coterminal angles give the same point, hence the same triangle ({{ref:fig:ex-ahsme98}}). The other two vertices lie on the $x$-axis, $10$ apart, so the triangle has base $10$ and height $|5\sin\theta|$, and area
$$\frac12\cdot10\cdot5|\sin\theta|=25|\sin\theta|.$$
The area is $10$ when $\sin\theta=\pm\frac25$, that is, when the third vertex is at height $2$ or $-2$. Each of the lines $y=2$ and $y=-2$ meets the circle at two points, since $2<5$. So there are $4$ triangles: choice (C).

{{fig:ex-ahsme98}}`
    },
    "p-ahsme58": {
      kind: "practice", slug: "1958-ahsme-38",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`Here $s$ and $c$ are the sine and cosine of the angle whose terminal side passes through $P$ (A2.16.2), so $s^2+c^2=1$ and
$$s^2-c^2=s^2-\left(1-s^2\right)=2s^2-1.$$
As $P$ varies, $s$ takes every value in $[-1,1]$, so $s^2$ takes every value in $[0,1]$ and $2s^2-1$ every value in $[-1,1]$, both ends included: $-1$ on the $x$-axis and $1$ on the $y$-axis. Choice (D).`
    },
    "p-amc06": {
      kind: "practice", slug: "2006-amc-12a-15",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Since $\cos x=0$, the terminal side of $x$ points straight up or straight down: $x$ is coterminal with $\frac\pi2$ or with $\frac{3\pi}2$. Since $\cos(x+z)=\frac12$, the terminal side of $x+z$ is at $\frac\pi3$ or at $\frac{5\pi}3$ (coterminal with $-\frac\pi3$). The angle $z$ turns the first side to the second, so it is one of
$$\frac\pi3-\frac\pi2,\quad\frac{5\pi}3-\frac\pi2,\quad\frac\pi3-\frac{3\pi}2,\quad\frac{5\pi}3-\frac{3\pi}2,$$
plus a multiple of $2\pi$. These are $-\frac\pi6$, $\frac{7\pi}6$, $-\frac{7\pi}6$ and $\frac\pi6$; the smallest positive value of $z$ is $\frac\pi6$, from straight down at $\frac{3\pi}2$ to $\frac{5\pi}3$. Choice (A).`
    },
    "pp-val": {
      kind: "practice",
      problem: String.raw`Find $\sin\frac{4\pi}3\cos\frac{5\pi}6+\tan\frac{7\pi}4$.`,
      answer: "-1/4", prompt: "Enter the exact value.",
      solution: String.raw`In degrees the angles are $240^\circ$, $150^\circ$ and $315^\circ$. The first is in Quadrant III with reference angle $60^\circ$, so $\sin240^\circ=-\frac{\sqrt3}2$; the second is in Quadrant II with reference angle $30^\circ$, so $\cos150^\circ=-\frac{\sqrt3}2$; the third is in Quadrant IV with reference angle $45^\circ$, so $\tan315^\circ=-1$. The value is
$$\left(-\frac{\sqrt3}2\right)\left(-\frac{\sqrt3}2\right)-1=\frac34-1=-\frac14.$$`
    },
    "c-red": {
      kind: "checkpoint",
      q: String.raw`Find $\tan840^\circ$.`,
      answer: "-sqrt(3)",
      solution: String.raw`$840^\circ=2\cdot360^\circ+120^\circ$, and $\tan120^\circ=\tan\left(180^\circ-60^\circ\right)=-\tan60^\circ=-\sqrt3$. (The tangent has period $180^\circ$, so $840^\circ-5\cdot180^\circ=-60^\circ$ gives the same answer at once.)`
    },
    "c-tanper": {
      kind: "checkpoint",
      q: String.raw`Angles $u$ and $v$ have $\tan u=\tan v$, both defined. What follows?`,
      choices: [String.raw`$u=v$`, String.raw`$u-v$ is a multiple of $360^\circ$`, String.raw`$u-v$ is a multiple of $180^\circ$`, String.raw`$u+v$ is a multiple of $180^\circ$`],
      answer: "C",
      solution: String.raw`The tangent has period $180^\circ$ (the row for $180^\circ+\theta$) and increases on $\left(-90^\circ,90^\circ\right)$, so equal tangents mean angles that differ by a multiple of $180^\circ$, and every such pair works: $\tan225^\circ=\tan45^\circ=1$. That pair also rules out (A) and (B), since $225^\circ-45^\circ=180^\circ$. Choice (B) is the tempting one: it carries the period $360^\circ$ of sine and cosine over to the tangent, but the half-turn changes the signs of both coordinates and leaves their quotient alone. Choice (D) confuses the period with the row for $180^\circ-\theta$, which changes the sign of the tangent: $\tan30^\circ\ne\tan150^\circ$.`
    },
    "ex-umd00": {
      kind: "example", slug: "2000-umd-hsmc-part-i-18",
      title: "Radians and the reference angle",
      solution: String.raw`The angles are in radians, and $\pi\approx3.14$, so $1<\frac\pi2<2<3<\pi$: the angle $1$ is in Quadrant I and the angles $2$ and $3$ are in Quadrant II. By the reduction formula for $\pi-\theta$,
$$\begin{gathered}\sin2=\sin(\pi-2)\approx\sin1.14,\\\sin3=\sin(\pi-3)\approx\sin0.14.\end{gathered}$$
Now all three angles $0.14$, $1$ and $1.14$ are between $0$ and $\frac\pi2$, where the sine increases (A2.15.3). So $\sin3<\sin1<\sin2$: choice (E).

The same question, with the choices in another order, is 2008 UMD HSMC 16.`
    },
    "ex-hmmt98": {
      kind: "example", slug: "1998-hmmt-february-advanced-topics-1",
      title: "Large angles",
      solution: String.raw`The angles are $2235^\circ$ and $345^\circ$. Subtract whole turns: $2235^\circ-6\cdot360^\circ=75^\circ$, and $345^\circ=360^\circ-15^\circ$, so $\sin345^\circ=-\sin15^\circ$. With the values of Section A2.15.2,
$$\begin{aligned}\sin2235^\circ\sin345^\circ&=-\sin75^\circ\sin15^\circ\\&=-\frac{\sqrt6+\sqrt2}4\cdot\frac{\sqrt6-\sqrt2}4\\&=-\frac{6-2}{16}=-\frac14.\end{aligned}$$`
    },
    "ex-ahsme78": {
      kind: "example", slug: "1978-ahsme-15",
      title: "A sum, a product and the quadrant",
      solution: String.raw`Square: $1+2\sin x\cos x=\frac1{25}$, so $\sin x\cos x=-\frac{12}{25}$. Then $\sin x$ and $\cos x$ have sum $\frac15$ and product $-\frac{12}{25}$, so they are the roots of $t^2-\frac15t-\frac{12}{25}=0$, that is, of $(5t)^2-(5t)-12=0$: they are $\frac45$ and $-\frac35$ in some order.

Which is which? On $0\le x<\pi$ the sine is not negative, so $\sin x=\frac45$, $\cos x=-\frac35$ and $\tan x=-\frac43$: choice (A).

The condition $0\le x<\pi$ is essential. Without it, $\sin x=-\frac35$ and $\cos x=\frac45$, in Quadrant IV, would also fit, with $\tan x=-\frac34$, and the answer would be (E).`
    },
    "p-umd12": {
      kind: "practice", slug: "2012-umd-hsmc-part-i-13",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`The angle $1$ is in Quadrant I, so $\tan1>0$. The angles $2$ and $3$ are in Quadrant II, and by the reduction formula $\tan\theta=-\tan(\pi-\theta)$,
$$\begin{gathered}\tan2=-\tan(\pi-2)\approx-\tan1.14,\\\tan3=-\tan(\pi-3)\approx-\tan0.14.\end{gathered}$$
The tangent increases on $\left(0,\frac\pi2\right)$, so $\tan0.14<\tan1.14$ and hence $\tan2<\tan3<0<\tan1$: choice (C).`
    },
    "p-amc21": {
      kind: "practice", slug: "2021-fall-amc-12b-13",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`Here $11c=2\pi$. Reduce each angle of the numerator by whole turns and the reduction formulas:
$$\begin{aligned}\sin6c&=\sin\left(\pi+\tfrac\pi{11}\right)=-\sin\tfrac\pi{11}\\&=-\sin\tfrac{10\pi}{11}=-\sin5c,\\\sin9c&=\sin\left(2\pi-\tfrac{4\pi}{11}\right)=-\sin2c,\\\sin12c&=\sin(2\pi+c)=\sin c,\\\sin15c&=\sin(2\pi+4c)=\sin4c.\end{aligned}$$
The two minus signs cancel, so the numerator is $\sin c\sin2c\sin3c\sin4c\sin5c$, which is the denominator. It is not $0$, because $c,2c,\ldots,5c$ all lie strictly between $0$ and $\pi$. The quotient is $1$: choice (E).`
    },
    "p-lehigh25": {
      kind: "practice", slug: "2025-lehigh-math-contest-9",
      answer: "3/2,-3/8", prompt: "Enter all values, separated by commas.",
      solution: String.raw`A geometric series with ratio $\sin x$ has a sum only if $|\sin x|<1$, and then the sum is $\frac{\sin x}{1-\sin x}=4$, so $\sin x=\frac45$. Then $\cos x=\pm\frac35$, and both signs occur: $x$ may lie in Quadrant I or II. In either case $|\cos x|<1$, and the second series has sum $\frac{\cos x}{1-\cos x}$:
$$\frac{3/5}{2/5}=\frac32\qquad\text{or}\qquad\frac{-3/5}{8/5}=-\frac38.$$
The same problem, asking only for the larger value, is 2001 Lehigh 21.`
    },
    "pp-cyc": {
      kind: "practice",
      problem: String.raw`Find $\displaystyle\sum_{n=1}^{2026}\cos\frac{n\pi}3$.`,
      answer: "-3/2", prompt: "Enter the exact value.",
      solution: String.raw`Raising $n$ by $6$ adds $2\pi$ to the angle, so the terms repeat with period $6$. One period, $n=1,\ldots,6$, gives
$$\frac12-\frac12-1-\frac12+\frac12+1=0.$$
Since $2026=6\cdot337+4$, the sum is the sum of the first four terms of a period: $\frac12-\frac12-1-\frac12=-\frac32$.`
    },
    "pp-six": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that $\sin^6x+\cos^6x=1-3\sin^2x\cos^2x$ for every real $x$, and deduce that $\frac14\le\sin^6x+\cos^6x\le1$. For which $x$ is each bound attained?`,
      solution: String.raw`Write $a=\sin^2x$ and $b=\cos^2x$, so $a+b=1$ ({{ref:thm-pyth}}). Then
$$a^3+b^3=(a+b)^3-3ab(a+b)=1-3ab,$$
which is the identity. Since $a,b\ge0$, $ab\ge0$, with equality exactly when $\sin x=0$ or $\cos x=0$; and $ab\le\left(\frac{a+b}2\right)^2=\frac14$, with equality exactly when $a=b=\frac12$. So $\frac14\le1-3ab\le1$. The upper bound $1$ is attained exactly at the quadrantal angles $x=90^\circ k$, and the lower bound $\frac14$ exactly when $\sin^2x=\frac12$, that is, at $x=45^\circ+90^\circ k$.`
    },
    "c-sin": {
      kind: "checkpoint",
      q: String.raw`Find $\sin165^\circ$.`,
      answer: "(sqrt(6)-sqrt(2))/4",
      solution: String.raw`$\sin\left(120^\circ+45^\circ\right)=\sin120^\circ\cos45^\circ+\cos120^\circ\sin45^\circ=\frac{\sqrt3}2\cdot\frac{\sqrt2}2-\frac12\cdot\frac{\sqrt2}2=\frac{\sqrt6-\sqrt2}4$. (Also $\sin165^\circ=\sin15^\circ$ by the reduction formula for $180^\circ-\theta$.)`
    },
    "c-chord": {
      kind: "checkpoint",
      q: String.raw`The points $P$ and $Q$ of the unit circle are at angles $100^\circ$ and $40^\circ$. Find the distance $PQ$.`,
      answer: "1",
      solution: String.raw`The radii $OP$ and $OQ$ have length $1$ and meet at $\angle POQ=100^\circ-40^\circ=60^\circ$ ({{ref:fig:c-chord}}). An isosceles triangle with a $60^\circ$ apex angle has all three angles $60^\circ$, so triangle $POQ$ is equilateral and $PQ=1$. No sine or cosine of $100^\circ$ or $40^\circ$ was needed.

{{fig:c-chord}}`
    },
    "ex-ahsme83": {
      kind: "example", slug: "1983-ahsme-11",
      title: "Recognizing the formula",
      solution: String.raw`With $a=x-y$ and $b=y$ the expression is $\sin a\cos b+\cos a\sin b=\sin(a+b)$ ({{ref:thm-sin}}), and $a+b=x$. So it is $\sin x$: choice (B). Expanding $\sin(x-y)$ and $\cos(x-y)$ first also works, but takes four times as long.`
    },
    "ex-amc26": {
      kind: "example", slug: "2026-amc-12a-15",
      title: "A sum times a difference",
      solution: String.raw`Multiply the sum and difference formulas ({{ref:thm-sin}}) and use $\cos^2=1-\sin^2$:
$$\begin{aligned}&\sin(a+b)\sin(a-b)\\&\quad=\sin^2a\cos^2b-\cos^2a\sin^2b\\&\quad=\sin^2a\left(1-\sin^2b\right)-\left(1-\sin^2a\right)\sin^2b\\&\quad=\sin^2a-\sin^2b.\end{aligned}$$
Here that is $\frac1{16}-\frac1{64}=\frac3{64}$, and $\log_2\frac3{64}=\log_23-6$. Since $1<\log_23<2$, this is between $-5$ and $-4$, and the greatest integer less than it is $-5$: choice (A). The cosines of $a$ and $b$ were never needed.`
    },
    "pp-rev": {
      kind: "practice",
      problem: String.raw`Find $\sin17^\circ\cos43^\circ+\sin73^\circ\cos47^\circ$.`,
      answer: "sqrt(3)/2", prompt: "Enter the exact value.",
      solution: String.raw`By the complementary reduction formulas, $\sin73^\circ=\cos17^\circ$ and $\cos47^\circ=\sin43^\circ$. The expression becomes
$$\begin{aligned}&\sin17^\circ\cos43^\circ\\&\quad+\cos17^\circ\sin43^\circ\\&=\sin60^\circ=\frac{\sqrt3}2.\end{aligned}$$`
    },
    "p-amc18": {
      kind: "practice", slug: "2018-amc-12a-9",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`For $x$ and $y$ in $[0,\pi]$, $\sin x\ge0$ and $\sin y\ge0$, while $\cos x\le1$ and $\cos y\le1$. So
$$\begin{aligned}\sin(x+y)&=\sin x\cos y+\cos x\sin y\\&\le\sin x+\sin y\end{aligned}$$
for every such $x$ and $y$: each product is a nonnegative number times something at most $1$. The inequality holds for every $y$ in $[0,\pi]$: choice (E).`
    },
    "p-umd18": {
      kind: "practice", slug: "2018-umd-hsmc-part-i-15",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`The square meets $\ell$ only at $A$, so it lies on one side of $\ell$ ({{ref:fig:p-umd18}}). Take $\ell$ as the $x$-axis, $A$ as the origin and the square above the axis, with $AB$ at $30^\circ$ to $\ell$. Then $B$ is at angle $30^\circ$ and $D$ at angle $120^\circ$, both at distance $1$, and the diagonal $AC$, of length $\sqrt2$, bisects the right angle $BAD$, so it points at angle $75^\circ$. The distance from $C$ to $\ell$ is its height,
$$\begin{aligned}\sqrt2\sin75^\circ&=\sqrt2\sin45^\circ\cos30^\circ\\&\qquad+\sqrt2\cos45^\circ\sin30^\circ\\&=\frac{\sqrt3}2+\frac12=\frac{\sqrt3+1}2.\end{aligned}$$
Choice (B).

{{fig:p-umd18}}`
    },
    "pp-120": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that $\sin x+\sin\left(x+120^\circ\right)+\sin\left(x+240^\circ\right)=0$ for every angle $x$.`,
      solution: String.raw`By {{ref:thm-sin}}, with $\cos120^\circ=\cos240^\circ=-\frac12$, $\sin120^\circ=\frac{\sqrt3}2$ and $\sin240^\circ=-\frac{\sqrt3}2$,
$$\begin{aligned}\sin\left(x+120^\circ\right)&=-\tfrac12\sin x+\tfrac{\sqrt3}2\cos x,\\\sin\left(x+240^\circ\right)&=-\tfrac12\sin x-\tfrac{\sqrt3}2\cos x.\end{aligned}$$
Their sum is $-\sin x$, and adding $\sin x$ gives $0$. Geometrically: the points of the unit circle at $x$, $x+120^\circ$ and $x+240^\circ$ are the vertices of an equilateral triangle centered at $O$, and the sum of their heights is three times the height of the center.`
    },
    "c-cos": {
      kind: "checkpoint",
      q: String.raw`Find $\cos80^\circ\cos20^\circ+\sin80^\circ\sin20^\circ$.`,
      answer: "1/2",
      solution: String.raw`It is $\cos\left(80^\circ-20^\circ\right)=\cos60^\circ=\frac12$.`
    },
    "ex-cos": {
      kind: "example",
      problem: String.raw`The angle $\alpha$ is in Quadrant II with $\sin\alpha=\frac35$, and $\beta$ is in Quadrant III with $\cos\beta=-\frac{12}{13}$. Find $\cos(\alpha+\beta)$, and the quadrant of $\alpha+\beta$.`,
      title: "Signs first, then the formula",
      solution: String.raw`The quadrants give the missing signs: $\cos\alpha=-\frac45$ and $\sin\beta=-\frac5{13}$. Then
$$\begin{aligned}\cos(\alpha+\beta)&=\left(-\tfrac45\right)\left(-\tfrac{12}{13}\right)-\tfrac35\left(-\tfrac5{13}\right)\\&=\tfrac{48+15}{65}=\tfrac{63}{65},\\\sin(\alpha+\beta)&=\tfrac35\left(-\tfrac{12}{13}\right)+\left(-\tfrac45\right)\left(-\tfrac5{13}\right)\\&=\tfrac{-36+20}{65}=-\tfrac{16}{65}.\end{aligned}$$
The cosine is positive and the sine negative, so $\alpha+\beta$ lies in Quadrant IV. (Check: $63^2+16^2=65^2$.) The cosine alone could not decide between Quadrants I and IV.`
    },
    "ex-rot": {
      kind: "example",
      problem: String.raw`An equilateral triangle has vertices $(0,0)$ and $(6,2)$, and its third vertex lies above the line through them. Find the third vertex.`,
      title: "A rotation in coordinates",
      solution: String.raw`The third vertex is the image of $(6,2)$ under the rotation about $(0,0)$ through $60^\circ$ or through $-60^\circ$; turning counterclockwise from a direction that points to the right moves the point above the line ({{ref:fig:ex-rot}}). By {{ref:thm-rot}} with $\cos60^\circ=\frac12$ and $\sin60^\circ=\frac{\sqrt3}2$, it is
$$\begin{gathered}\left(6\cdot\tfrac12-2\cdot\tfrac{\sqrt3}2,\ 6\cdot\tfrac{\sqrt3}2+2\cdot\tfrac12\right)\\=\left(3-\sqrt3,\ 1+3\sqrt3\right).\end{gathered}$$
Check: its distance from the origin is $\sqrt{\left(3-\sqrt3\right)^2+\left(1+3\sqrt3\right)^2}=\sqrt{40}$, the length of the side from $(0,0)$ to $(6,2)$.

{{fig:ex-rot}}`
    },
    "p-ahsme84": {
      kind: "practice", slug: "1984-ahsme-15",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`Move everything to one side: $\cos2x\cos3x-\sin2x\sin3x=0$, that is, $\cos5x=0$ ({{ref:thm-cos}}). Among the choices only $x=18^\circ$ works, since $\cos90^\circ=0$; the others give $\cos150^\circ$, $\cos180^\circ$, $\cos225^\circ$ and $\cos300^\circ$, none of them $0$. Choice (A).`
    },
    "pp-ang": {
      kind: "practice",
      problem: String.raw`The angles $\alpha$ and $\beta$ are acute, $\cos\alpha=\frac{13}{14}$ and $\cos(\alpha+\beta)=\frac17$. Find $\beta$ in degrees.`,
      answer: "60", prompt: "Enter the angle in degrees.",
      solution: String.raw`Write $\beta=(\alpha+\beta)-\alpha$. Since $0^\circ<\alpha+\beta<180^\circ$, its sine is positive: $\sin(\alpha+\beta)=\sqrt{1-\frac1{49}}=\frac{4\sqrt3}7$. Also $\sin\alpha=\sqrt{1-\frac{169}{196}}=\frac{3\sqrt3}{14}$. Then
$$\begin{aligned}\cos\beta&=\cos(\alpha+\beta)\cos\alpha+\sin(\alpha+\beta)\sin\alpha\\&=\frac{13}{98}+\frac{36}{98}=\frac12,\end{aligned}$$
and $\beta$, being acute, is $60^\circ$.`
    },
    "pp-prod": {
      kind: "practice",
      problem: String.raw`Find $\cos^252.5^\circ-\sin^27.5^\circ$.`,
      answer: "sqrt(2)/4", prompt: "Enter the exact value.",
      solution: String.raw`By the product formula (A2.16.5), $\cos^2\alpha-\sin^2\beta=\cos(\alpha+\beta)\cos(\alpha-\beta)$. With $\alpha=52.5^\circ$ and $\beta=7.5^\circ$, this is $\cos60^\circ\cos45^\circ=\frac12\cdot\frac{\sqrt2}2=\frac{\sqrt2}4$.`
    },
    "c-tan": {
      kind: "checkpoint",
      q: String.raw`Find $\tan105^\circ$.`,
      answer: "-2-sqrt(3)",
      solution: String.raw`$\tan\left(60^\circ+45^\circ\right)=\dfrac{\sqrt3+1}{1-\sqrt3}=-\dfrac{\left(\sqrt3+1\right)^2}{2}=-\dfrac{4+2\sqrt3}2=-2-\sqrt3$. As a check, $105^\circ$ is in Quadrant II, where the tangent is negative.`
    },
    "ex-aime86": {
      kind: "example", slug: "1986-aime-3",
      title: "Tangents from their sum and the sum of cotangents",
      solution: String.raw`The cotangents are defined, so $\tan x$ and $\tan y$ are not $0$, and
$$\cot x+\cot y=\frac{\tan x+\tan y}{\tan x\tan y}=\frac{25}{\tan x\tan y}=30,$$
so $\tan x\tan y=\frac56$. Then by {{ref:thm-tan}},
$$\tan(x+y)=\frac{\tan x+\tan y}{1-\tan x\tan y}=\frac{25}{1/6}=150.$$
The same problem with the numbers $4$ and $5$ is 2009 HMMT February Algebra 3.`
    },
    "ex-ahsme85": {
      kind: "example", slug: "1985-ahsme-16",
      title: String.raw`Two angles that add to $45^\circ$`,
      solution: String.raw`Since $A+B=45^\circ$, the tangent formula gives $1=\tan45^\circ=\dfrac{\tan A+\tan B}{1-\tan A\tan B}$, so $\tan A+\tan B+\tan A\tan B=1$. Adding $1$ to both sides and factoring,
$$(1+\tan A)(1+\tan B)=2.$$
Choice (B). Neither $\tan20^\circ$ nor $\tan25^\circ$ has a simple exact value, but the product does.`
    },
    "ex-aime88": {
      kind: "example", slug: "1988-aime-7",
      title: "An angle split by an altitude",
      solution: String.raw`Let $D$ be the foot of the altitude, with $BD=3$ and $DC=17$, and let $h=AD$ ({{ref:fig:ex-aime88}}). The altitude splits $\angle CAB$ into the acute angles of the right triangles $ABD$ and $ACD$, whose tangents are $\frac3h$ and $\frac{17}h$. By {{ref:thm-tan}},
$$\frac{22}7=\frac{\frac3h+\frac{17}h}{1-\frac{51}{h^2}}=\frac{20h}{h^2-51}.$$
So $22h^2-140h-1{,}122=0$, that is, $11h^2-70h-561=(11h+51)(h-11)=0$, and $h=11$. The area is $\frac12\cdot20\cdot11=110$.

{{fig:ex-aime88}}`
    },
    "p-amc23": {
      kind: "practice", slug: "2023-amc-12a-11",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`The acute angle $\varphi$ between lines with slopes $m_1$ and $m_2$ has
$$\tan\varphi=\left|\frac{m_1-m_2}{1+m_1m_2}\right|=\frac{2-\frac13}{1+\frac23}=\frac{5/3}{5/3}=1,$$
so $\varphi=45^\circ$: choice (C) ({{ref:fig:p-amc23}}).

{{fig:p-amc23}}`
    },
    "p-amc20": {
      kind: "practice", slug: "2020-amc-12a-12",
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`The point $(20,20)$ lies on $\ell$, since $60-100+40=0$, so the rotation keeps it on the line and adds $45^\circ$ to the inclination $\alpha$ of $\ell$, whose slope is $\tan\alpha=\frac35$ ({{ref:fig:p-amc20}}). The slope of $k$ is
$$\tan\left(\alpha+45^\circ\right)=\frac{\frac35+1}{1-\frac35}=4.$$
So $k$ is $y-20=4(x-20)$, which meets the $x$-axis at $x=15$: choice (B).

{{fig:p-amc20}}`
    },
    "p-duke18": {
      kind: "practice", slug: "2018-duke-math-meet-individual-6",
      answer: "2", prompt: "Enter the length.",
      solution: String.raw`$D$ lies on $AB$ with $DB=1$ and $AD=3$. Let $BC=a$. In the right triangles $ABC$ and $DBC$, $\tan\angle ACB=\frac4a$ and $\tan\angle DCB=\frac1a$, and $\angle ACD=\angle ACB-\angle DCB$ ({{ref:fig:difference}}). This angle is acute with sine $\frac35$, so its tangent is $\frac34$. By {{ref:thm-tan}},
$$\frac34=\frac{\frac4a-\frac1a}{1+\frac4{a^2}}=\frac{3a}{a^2+4},$$
so $a^2-4a+4=0$ and $a=2$.

{{fig:difference}}`
    },
    "p-umd24": {
      kind: "practice", slug: "2026-umd-hsmc-part-i-24",
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`The last angle is $\frac{1013\pi}{4052}=\frac\pi4$, so its factor is $1+1=2$. The other angles pair off: $\frac{k\pi}{4052}+\frac{(1013-k)\pi}{4052}=\frac\pi4$ for $k=1,\ldots,506$, and each pair of factors has product $2$ (A2.16.6, pairs that add to $45^\circ$). The $1012$ factors form $506$ pairs, so
$$P=2^{506}\cdot2=2^{507}.$$
The smallest possible base is $m=2$, with $n=507$, and $m+n=509$: choice (A).`
    },
    "c-comb": {
      kind: "checkpoint",
      q: String.raw`Find the largest value of $3\sin x+3\sqrt3\cos x$.`,
      answer: "6",
      solution: String.raw`$3\sin x+3\sqrt3\cos x=6\left(\frac12\sin x+\frac{\sqrt3}2\cos x\right)=6\sin\left(x+60^\circ\right)$, whose largest value is $6$, at $x=30^\circ$.`
    },
    "ex-comb": {
      kind: "example",
      problem: String.raw`Find every $x$ in $[0^\circ,360^\circ)$ with $\sqrt3\sin x+\cos x=\sqrt2$, and the largest value of $\sqrt3\sin x+\cos x$.`,
      title: "One shifted sine",
      solution: String.raw`As shown above, $\sqrt3\sin x+\cos x=2\sin\left(x+30^\circ\right)$. So the equation is $\sin\left(x+30^\circ\right)=\frac{\sqrt2}2$. As $x$ runs over $[0^\circ,360^\circ)$, the angle $u=x+30^\circ$ runs over $[30^\circ,390^\circ)$. The sine is $\frac{\sqrt2}2$ at $45^\circ$ and $135^\circ$ in one turn, and the next solution, $405^\circ$, is beyond $390^\circ$. So $u=45^\circ$ or $135^\circ$, and $x=15^\circ$ or $105^\circ$. The largest value of $2\sin u$ is $2$, at $u=90^\circ$, that is, $x=60^\circ$.

Check: $\sqrt3\sin15^\circ+\cos15^\circ=\frac{\sqrt3\left(\sqrt6-\sqrt2\right)+\sqrt6+\sqrt2}4=\frac{3\sqrt2-\sqrt6+\sqrt6+\sqrt2}4=\sqrt2$.`
    },
    "ex-range": {
      kind: "example",
      problem: String.raw`Find the largest and the smallest values of $\sin x+\sqrt3\cos x$ for $0^\circ\le x\le90^\circ$.`,
      title: "A shifted sine on part of a turn",
      solution: String.raw`Taken term by term the question is awkward: $\sin x$ rises from $0$ to $1$ while $\sqrt3\cos x$ falls from $\sqrt3$ to $0$, and nothing says where their sum peaks. A sine and a cosine of the same angle, with coefficients $1$ and $\sqrt3$, signal a single sine. One of the common forms gives
$$\sin x+\sqrt3\cos x=2\sin\left(x+60^\circ\right).$$
As $x$ runs from $0^\circ$ to $90^\circ$, the angle $u=x+60^\circ$ runs from $60^\circ$ to $150^\circ$. On that arc the sine rises from $\sin60^\circ=\frac{\sqrt3}2$ to $1$ at $u=90^\circ$, then falls to $\sin150^\circ=\frac12$. So the largest value is $2\cdot1=2$, at $x=30^\circ$, and the smallest is $2\cdot\frac12=1$, at $x=90^\circ$.

The tempting answer $-2$ for the smallest value is the minimum over all $x$, reached at $u=270^\circ$, that is, at $x=210^\circ$, far outside the interval. The largest value happens to be the global one because $u=90^\circ$ lies on the arc. Had the interval been $60^\circ\le x\le90^\circ$, the arc would have run from $120^\circ$ to $150^\circ$, and the largest value would have been $2\sin120^\circ=\sqrt3$.

Check at the ends: $x=0^\circ$ gives $\sqrt3\approx1.73$ and $x=90^\circ$ gives $1$, both between $1$ and $2$.`
    },
    "c-one": {
      kind: "checkpoint",
      q: String.raw`Which expression has largest value $\sqrt2$? In (A), $x$ and $y$ vary independently.`,
      choices: [String.raw`$\sin x+\cos y$`, String.raw`$\sin x+\cos\left(x+90^\circ\right)$`, String.raw`$\sin\left(x+30^\circ\right)+\cos\left(x-60^\circ\right)$`, String.raw`$\sin x-\cos x$`],
      answer: "D",
      solution: String.raw`(D) is $\sqrt2\sin\left(x-45^\circ\right)$, whose largest value is $\sqrt2$, at $x=135^\circ$; the minus sign only shifts the angle. In (A) the angles are independent, so $x=90^\circ$ and $y=0^\circ$ give $2$. In (B), $\cos\left(x+90^\circ\right)=-\sin x$, so the sum is always $0$. In (C), $\cos\left(x-60^\circ\right)=\sin\left(150^\circ-x\right)$ by the complementary reduction formula, and $\sin\left(150^\circ-x\right)=\sin\left(x+30^\circ\right)$ by the one for $180^\circ-\theta$; the sum is $2\sin\left(x+30^\circ\right)$, with largest value $2$. A sine plus a cosine is $\sqrt2$ times a single sine only when, written through $\sin x$ and $\cos x$ of one angle, its coefficients are $1$ and $\pm1$.`
    },
    "pp-shift": {
      kind: "practice",
      problem: String.raw`Find the largest value of $\sin\left(x+20^\circ\right)+\sin\left(x+80^\circ\right)$.`,
      answer: "sqrt(3)", prompt: "Enter the exact value.",
      solution: String.raw`Center the two angles: with $u=x+50^\circ$ the sum is $\sin\left(u-30^\circ\right)+\sin\left(u+30^\circ\right)$. Expanding both with {{ref:thm-sin}}, the terms $\pm\cos u\sin30^\circ$ cancel and
$$\begin{aligned}\sin\left(u-30^\circ\right)+\sin\left(u+30^\circ\right)&=2\sin u\cos30^\circ\\&=\sqrt3\sin u.\end{aligned}$$
The largest value is $\sqrt3$, at $u=90^\circ$, that is, $x=40^\circ$.`
    },
    "pp-max": {
      kind: "practice",
      problem: String.raw`Find the largest value of $\left(\sin x+\sqrt3\cos x\right)\left(\sqrt3\sin x-\cos x\right)$.`,
      hints: [String.raw`What single sine is each factor? How are the two angles related?`],
      answer: "2", prompt: "Enter the maximum.",
      solution: String.raw`The factors are $2\sin\left(x+60^\circ\right)$ and $2\sin\left(x-30^\circ\right)$. With $u=x+60^\circ$, the second angle is $u-90^\circ$, and $\sin\left(u-90^\circ\right)=-\cos u$. So the product is $-4\sin u\cos u$. Since $2|\sin u\cos u|\le\sin^2u+\cos^2u=1$, the product is at most $2$, with equality when $\sin u=-\cos u$ and $\sin u\cos u<0$, for instance $u=135^\circ$, $x=75^\circ$.

Check at $x=75^\circ$: the factors are $2\sin135^\circ=\sqrt2$ and $2\sin45^\circ=\sqrt2$, with product $2$.`
    },
    "pp-10": {
      kind: "practice",
      problem: String.raw`Find $\dfrac1{\sin10^\circ}-\dfrac{\sqrt3}{\cos10^\circ}$.`,
      hints: [String.raw`Over a common denominator, what single cosine is the numerator a multiple of? And the denominator, which sine?`],
      answer: "4", prompt: "Enter the exact value.",
      solution: String.raw`Over a common denominator,
$$\begin{aligned}&\frac{\cos10^\circ-\sqrt3\sin10^\circ}{\sin10^\circ\cos10^\circ}\\&\quad=\frac{2\left(\cos60^\circ\cos10^\circ-\sin60^\circ\sin10^\circ\right)}{\sin10^\circ\cos10^\circ}\\&\quad=\frac{2\cos70^\circ}{\sin10^\circ\cos10^\circ}.\end{aligned}$$
Now $\cos70^\circ=\sin20^\circ$, and $\sin20^\circ=\sin\left(10^\circ+10^\circ\right)=2\sin10^\circ\cos10^\circ$ ({{ref:thm-sin}}). So the value is $\dfrac{2\cdot2\sin10^\circ\cos10^\circ}{\sin10^\circ\cos10^\circ}=4$.`
    },
    "c-sys": {
      kind: "checkpoint",
      q: String.raw`Angles $\alpha$ and $\beta$ satisfy $\cos\alpha+\cos\beta=1$ and $\sin\alpha+\sin\beta=1$. Find $\cos(\alpha-\beta)$.`,
      answer: "0",
      solution: String.raw`Squaring and adding, $2+2\cos(\alpha-\beta)=1+1=2$, so $\cos(\alpha-\beta)=0$. (For instance $\alpha=0^\circ$ and $\beta=90^\circ$.)`
    },
    "ex-amc07": {
      kind: "example", slug: "2007-amc-12a-17",
      title: "Square and add",
      solution: String.raw`Square both equations and add:
$$\begin{aligned}\frac53+1&=(\sin a+\sin b)^2+(\cos a+\cos b)^2\\&=2+2\cos(a-b).\end{aligned}$$
So $2\cos(a-b)=\frac83-2=\frac23$ and $\cos(a-b)=\frac13$: choice (B). The individual angles were never found, and need not be.`
    },
    "ex-ahsme99": {
      kind: "example", slug: "1999-ahsme-27",
      title: "Square, add, and check against the triangle",
      solution: String.raw`Square both equations and add, using $\sin^2+\cos^2=1$ twice:
$$9+16+24\left(\sin A\cos B+\cos A\sin B\right)=36+1,$$
so $24\sin(A+B)=12$ and $\sin(A+B)=\frac12$. Since $C=180^\circ-(A+B)$, $\sin C=\frac12$, so $C=30^\circ$ or $C=150^\circ$.

Squaring may have added a solution, so test both. If $C=150^\circ$, then $A<30^\circ$, so $\sin A<\frac12$ and $3\sin A+4\cos B<\frac32+4<6$, contradicting the first equation. So $C=30^\circ$: choice (A).`
    },
    "ex-amc10": {
      kind: "example", slug: "2010-amc-12b-13",
      title: "A sum at its largest value",
      solution: String.raw`A cosine and a sine are each at most $1$, so their sum is $2$ only if $\cos(2A-B)=1$ and $\sin(A+B)=1$. In a triangle $0^\circ<A+B<180^\circ$, so $A+B=90^\circ$. And $2A-B$ is strictly between $-180^\circ$ and $360^\circ$, where the cosine equals $1$ only at $0^\circ$; so $B=2A$. Hence $A=30^\circ$, $B=60^\circ$ and $C=90^\circ$. The side $AB=4$ is the hypotenuse, and $BC$, opposite the $30^\circ$ angle, is $4\sin30^\circ=2$: choice (C).`
    },
    "pp-three": {
      kind: "practice",
      problem: String.raw`Angles $\alpha$, $\beta$, $\gamma$ satisfy $\cos\alpha+\cos\beta+\cos\gamma=0$ and $\sin\alpha+\sin\beta+\sin\gamma=0$. Find $\cos(\alpha-\beta)$.`,
      answer: "-1/2", prompt: "Enter the exact value.",
      solution: String.raw`Move $\gamma$ to the right: $\cos\alpha+\cos\beta=-\cos\gamma$ and $\sin\alpha+\sin\beta=-\sin\gamma$. Square and add:
$$2+2\cos(\alpha-\beta)=\cos^2\gamma+\sin^2\gamma=1,$$
so $\cos(\alpha-\beta)=-\frac12$. By symmetry the same holds for every pair: the three points of the unit circle are $120^\circ$ apart, the vertices of an equilateral triangle centered at $O$, as in the Practice Problem on $\sin x+\sin\left(x+120^\circ\right)+\sin\left(x+240^\circ\right)$.`
    },
    "p-own-sum": {
      kind: "practice",
      title: "The cosine of the sum",
      answer: "-3/5",
      problem: String.raw`Angles $\alpha$ and $\beta$ satisfy $\cos\alpha+\cos\beta=\frac12$ and $\sin\alpha+\sin\beta=1$. Find $\cos(\alpha+\beta)$.`,
      solution: String.raw`Call the two sums $C=\frac12$ and $S=1$. Squaring and adding gave $C^2+S^2=2+2\cos(\alpha-\beta)$. Squaring and subtracting brings in the sum of the angles:
$$\begin{aligned}&C^2-S^2\\&=\cos2\alpha+\cos2\beta+2\cos(\alpha+\beta)\\&=2\cos(\alpha+\beta)\cos(\alpha-\beta)+2\cos(\alpha+\beta)\\&=\cos(\alpha+\beta)\left(2+2\cos(\alpha-\beta)\right).\end{aligned}$$
Here $\cos2\alpha+\cos2\beta=2\cos(\alpha+\beta)\cos(\alpha-\beta)$ is the sum of the formulas for the cosine of $(\alpha+\beta)\pm(\alpha-\beta)$.

Dividing the two results,
$$\cos(\alpha+\beta)=\frac{C^2-S^2}{C^2+S^2}=\frac{\frac14-1}{\frac14+1}=-\frac35.$$`
    },
    "pp-mix": {
      kind: "practice",
      problem: String.raw`Angles $x$ and $y$ satisfy $\sin x+\sin y=\frac12$ and $\cos x-\cos y=\frac13$. Find $\cos(x+y)$.`,
      answer: "59/72", prompt: "Enter the exact value.",
      solution: String.raw`Square and add:
$$\begin{aligned}\frac14+\frac19&=(\sin x+\sin y)^2+(\cos x-\cos y)^2\\&=2+2\left(\sin x\sin y-\cos x\cos y\right)\\&=2-2\cos(x+y).\end{aligned}$$
So $2\cos(x+y)=2-\frac{13}{36}=\frac{59}{36}$ and $\cos(x+y)=\frac{59}{72}$. The sign pattern decided which formula appeared: a sum of sines with a difference of cosines gives the cosine of the sum.`
    },
    "c-ext": {
      kind: "checkpoint",
      q: String.raw`For acute $x$, find the smallest value of $\tan x+4\cot x$.`,
      answer: "4",
      solution: String.raw`$\tan x$ and $\cot x=\frac1{\tan x}$ are positive, so by AM–GM $\tan x+4\cot x\ge2\sqrt{4\tan x\cot x}=4$, with equality when $\tan x=4\cot x$, that is, $\tan x=2$, which an acute angle attains.`
    },
    "ex-tri": {
      kind: "example",
      problem: String.raw`In triangle $ABC$, $\sin(2A+B)=3\sin B$. Find the largest possible value of $\tan B$.`,
      title: "A bound in a triangle",
      solution: String.raw`__Rewrite the condition.__ Let $S=A+B$. Then $2A+B=S+A$ and $B=S-A$, so the condition is $\sin(S+A)=3\sin(S-A)$. Expanding both sides ({{ref:thm-sin}}),
$$\begin{aligned}&\sin S\cos A+\cos S\sin A\\&\quad=3\sin S\cos A-3\cos S\sin A,\end{aligned}$$
that is, $4\cos S\sin A=2\sin S\cos A$. If $\cos A=0$, this forces $\cos S\sin A=0$ with $\sin A=1$, so $\cos S=0$, impossible as $S>A=90^\circ$; and if $\cos S=0$, it forces $\sin S\cos A=0$, impossible as $A<S=90^\circ$. So both cosines are nonzero and, dividing by $\cos A\cos S$, $\tan S=2\tan A$.

__Bound.__ Let $t=\tan A$. By {{ref:thm-tan}},
$$\tan B=\tan(S-A)=\frac{2t-t}{1+2t^2}=\frac t{1+2t^2}.$$
If $t<0$, then $\tan B<0$. If $t>0$, then $1+2t^2\ge2\sqrt2\,t$ by AM–GM, so $\tan B\le\frac1{2\sqrt2}=\frac{\sqrt2}4$, with equality at $t=\frac1{\sqrt2}$.

__Attained.__ Take $A$ acute with $\tan A=\frac1{\sqrt2}$ and $S$ acute with $\tan S=\sqrt2$. Then $S>A$, so $B=S-A$ is a positive angle and $C=180^\circ-S$ completes a triangle; reversing the steps, it satisfies the condition. So the largest value of $\tan B$ is $\frac{\sqrt2}4$.`
    },
    "ex-chmmc14": {
      kind: "example", slug: "2014-chmmc-individual-10",
      title: "The largest difference of two angles",
      solution: String.raw`Let $t=\tan b>0$. Then $\tan a=5t>t$, so $a>b$, the difference $a-b$ is acute, and
$$\tan(a-b)=\frac{5t-t}{1+5t^2}=\frac{4t}{1+5t^2}\le\frac{4t}{2\sqrt5\,t}=\frac2{\sqrt5},$$
by AM–GM, with equality at $t=\frac1{\sqrt5}$. For an acute angle the sine increases with the tangent, since $\sin\theta=\frac{\tan\theta}{\sqrt{1+\tan^2\theta}}$ (A2.15.4). So the largest value of $\sin(a-b)$ is
$$\frac{2/\sqrt5}{\sqrt{1+4/5}}=\frac{2/\sqrt5}{3/\sqrt5}=\frac23.$$`
    },
    "p-pumac09": {
      kind: "practice", slug: "2009-pumac-division-b-algebra-7",
      hints: [String.raw`What goes wrong for odd $n$ when the sine and the cosine are both negative? For even $n=2k$, how small can $a^k+b^k$ be when $a+b=1$ and $a,b\ge0$?`],
      answer: "8", prompt: "Enter $n$.",
      solution: String.raw`__Odd $n$ fail.__ At $x=225^\circ$, $\sin x=\cos x=-\frac{\sqrt2}2$, and for odd $n$ the sum $\sin^nx+\cos^nx$ is negative, below $\frac1n$.

__Even $n=2k$.__ With $a=\sin^2x$ and $b=\cos^2x$, $a+b=1$ and $a,b\ge0$. By the power mean inequality (A2.12.3), $\frac{a^k+b^k}2\ge\left(\frac{a+b}2\right)^k$, so $\sin^nx+\cos^nx=a^k+b^k\ge2^{1-k}$, with equality at $x=45^\circ$. The condition holds for all $x$ exactly when $2^{1-k}\ge\frac1{2k}$, that is, $2^k\le4k$. This holds for $k=1,2,3,4$ (at $k=4$, $16=16$) and fails for $k=5$, where $32>20$; and once $2^k>4k$ with $k\ge5$, then $2^{k+1}>8k\ge4(k+1)$, so it fails for every larger $k$. The largest $n$ is $8$.`
    },
    "p-chmmc18": {
      kind: "practice", slug: "2018-chmmc-individual-14",
      answer: "72",
      solution: String.raw`__Rewrite both parts with half angles.__ Since $A+B+C=180^\circ$, $\sin C=\sin(A+B)$ and $\sin\frac{A+B}2=\cos\frac C2$. So
$$\begin{aligned}&\sin A+\sin B+\sin C\\&=2\sin\tfrac{A+B}2\left(\cos\tfrac{A-B}2+\cos\tfrac{A+B}2\right)\\&=4\cos\tfrac A2\cos\tfrac B2\cos\tfrac C2.\end{aligned}$$
Also $\sin A\sin B\sin C$ is $8$ times the product of the three sines and the three cosines of the half angles. The condition becomes
$$2\sin\tfrac A2\sin\tfrac B2\sin\tfrac C2=\tfrac14.$$

__The largest value of the left side.__ Let $s=\sin\frac C2=\cos\frac{A+B}2$. Then
$$\begin{aligned}2\sin\tfrac A2\sin\tfrac B2\sin\tfrac C2&=\left(\cos\tfrac{A-B}2-s\right)s\\&\le(1-s)s\le\tfrac14.\end{aligned}$$
The condition asks for equality in both places, so $A=B$ and $s=\frac12$, that is, $C=60^\circ$. The only triangles that qualify are equilateral.

__The perimeter.__ With side $a$, $\frac{\sqrt3}4a^2=144\sqrt3$ gives $a=24$, and the perimeter is $72$.`
    },
    "p-lehigh21": {
      kind: "practice", slug: "2021-lehigh-math-contest-26",
      hints: [String.raw`Can every term be expressed through $t=\sin x+\cos x$? What is $\sin x\cos x$ in terms of $t$?`],
      answer: "2sqrt(2)-1", prompt: "Enter the minimum.",
      solution: String.raw`Let $s=\sin x$, $c=\cos x$ and $t=s+c$; the expression is defined when $sc\ne0$, and then $sc=\frac{t^2-1}2$, so $t\ne\pm1$. Now $\tan x+\cot x=\frac{s^2+c^2}{sc}=\frac1{sc}$ and $\sec x+\csc x=\frac{s+c}{sc}=\frac t{sc}$, so the expression inside the absolute value is
$$E=t+\frac{1+t}{sc}=t+\frac{2(1+t)}{(t-1)(t+1)}=t+\frac2{t-1}.$$
Combining the two terms (A2.16.7), $t=\sqrt2\sin\left(x+45^\circ\right)$ takes every value in $\left[-\sqrt2,\sqrt2\right]$; so $u=t-1$ ranges over $\left[-1-\sqrt2,\sqrt2-1\right]$, except $u=0$ and $u=-2$, and $E=1+u+\frac2u$.

If $u>0$, then $u\le\sqrt2-1$ and $E>\frac2u\ge\frac2{\sqrt2-1}>4$. If $u<0$, then by AM–GM $|u|+\frac2{|u|}\ge2\sqrt2$, so $E\le1-2\sqrt2<0$ and $|E|\ge2\sqrt2-1$, with equality at $u=-\sqrt2$, that is, $t=1-\sqrt2$, which is allowed. So the minimum is $2\sqrt2-1\approx1.83$.`
    },
    "r-ahsme99": {
      kind: "practice", slug: "1999-ahsme-15",
      answer: "E", prompt: "Enter the letter of your choice.",
      solution: String.raw`$(\sec x-\tan x)(\sec x+\tan x)=\sec^2x-\tan^2x=1$ ({{ref:thm-pyth}}), so $\sec x+\tan x=\frac12=0.5$: choice (E). Such an $x$ exists: $\sec x=\frac54$ and $\tan x=-\frac34$, in Quadrant IV.`
    },
    "r-umd26": {
      kind: "practice", slug: "2026-umd-hsmc-part-i-15",
      answer: "D", prompt: "Enter the letter of your choice.",
      solution: String.raw`In $A$, pair $\cos k^\circ$ with $\cos\left(180-k\right)^\circ=-\cos k^\circ$ for $k=0,\ldots,89$; the pairs cancel and the middle term is $\cos90^\circ=0$, so $A=0$. In $B$, pair $\sin\left(180-k\right)^\circ$ with $\sin\left(180+k\right)^\circ=-\sin\left(180-k\right)^\circ$ for $k=1,\ldots,90$; the middle term is $\sin180^\circ=0$, so $B=0$. Then $C=\sin0^\circ+\cos0^\circ=1$, and $A=B<C$: choice (D).`
    },
    "r-ahsme83": {
      kind: "practice", slug: "1983-ahsme-20",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`By Vieta, $p=\tan\alpha+\tan\beta$ and $q=\tan\alpha\tan\beta$, which is not $0$ because the cotangents exist. The cotangents are the reciprocals, so
$$\begin{gathered}r=\cot\alpha+\cot\beta=\frac{\tan\alpha+\tan\beta}{\tan\alpha\tan\beta}=\frac pq,\\s=\cot\alpha\cot\beta=\frac1q,\end{gathered}$$
and $rs=\frac p{q^2}$: choice (C).`
    },
    "r-lehigh07": {
      kind: "practice", slug: "2007-lehigh-math-contest-25", variable: "c",
      answer: "sqrt(1+2c)", prompt: "Enter an expression in c.",
      solution: String.raw`By Vieta, $b=\sin\frac\pi9+\cos\frac\pi9$ and $c=\sin\frac\pi9\cos\frac\pi9$. Squaring the first, $b^2=1+2c$. Both roots are positive, since $\frac\pi9=20^\circ$ is acute, so $b>0$ and $b=\sqrt{1+2c}$.`
    },
    "r-lehigh10": {
      kind: "practice", slug: "2010-lehigh-math-contest-24",
      answer: "-3", prompt: "Enter the exact value.",
      solution: String.raw`At $B=(4,2)$ the sides go to $O=(0,0)$, along a line of slope $\frac12$, and to $C=(5,1)$, along a line of slope $-1$ ({{ref:fig:r-lehigh10}}). The lines have inclinations $\beta$ with $\tan\beta=\frac12$ and $\alpha=135^\circ$, so they meet at angles $\alpha-\beta$ and its supplement, where
$$\tan(\alpha-\beta)=\frac{-1-\frac12}{1+(-1)\cdot\frac12}=-3.$$
Which of the two is the triangle's angle? $OB^2+BC^2=20+2<26=OC^2$, so the angle at $B$ is obtuse (G1.4), and its tangent is the negative one, $-3$. (The acute angle between the lines has tangent $3$.)

{{fig:r-lehigh10}}`
    },
    "r-aime96": {
      kind: "practice", slug: "1996-aime-10",
      answer: "159", prompt: "Enter the integer.",
      solution: String.raw`Divide the numerator and the denominator by $\cos96^\circ\ne0$:
$$\begin{aligned}&\frac{\cos96^\circ+\sin96^\circ}{\cos96^\circ-\sin96^\circ}\\&=\frac{1+\tan96^\circ}{1-\tan96^\circ}\\&=\tan\left(45^\circ+96^\circ\right)=\tan141^\circ.\end{aligned}$$
Two angles have the same tangent exactly when they differ by a multiple of $180^\circ$ (A2.16.3), so $19x\equiv141\pmod{180}$. Since $19\cdot19=361\equiv1\pmod{180}$, multiply by $19$: $x\equiv19\cdot141=2{,}679\equiv159\pmod{180}$. The smallest positive solution is $159$.`
    },
    "r-amc24": {
      kind: "practice", slug: "2024-amc-12b-21",
      answer: "C", prompt: "Enter the letter of your choice.",
      solution: String.raw`The smallest angles $\alpha$ and $\beta$ of the $3$-$4$-$5$ and $5$-$12$-$13$ triangles have $\tan\alpha=\frac34$ and $\tan\beta=\frac5{12}$, so
$$\tan(\alpha+\beta)=\frac{\frac34+\frac5{12}}{1-\frac34\cdot\frac5{12}}=\frac{14/12}{33/48}=\frac{56}{33}.$$
The third angle is $\gamma=90^\circ-(\alpha+\beta)$, so $\tan\gamma=\cot(\alpha+\beta)=\frac{33}{56}$. Its triangle has legs in the ratio $33:56$; since $\gcd(33,56)=1$ and $33^2+56^2=65^2$, it is the primitive triple $33$-$56$-$65$, whose smallest angle is indeed $\gamma$. The perimeter is $154$: choice (C).`
    },
    "r-smt21": {
      kind: "practice", slug: "2021-smt-geometry-5",
      answer: "1", prompt: "Enter the area.",
      solution: String.raw`In the right triangle $CBE$, with the right angle at $B$, $BE=BC\tan20^\circ=\tan20^\circ$; likewise $DF=\tan25^\circ$. The triangle $EAF$ has a right angle at $A$ and legs $AE=1+\tan20^\circ$ and $AF=1+\tan25^\circ$ ({{ref:fig:tan-square}}). Since $20^\circ+25^\circ=45^\circ$, its area is $\frac12\left(1+\tan20^\circ\right)\left(1+\tan25^\circ\right)=\frac12\cdot2=1$ (A2.16.6).

{{fig:tan-square}}`
    },
    "r-pumac14": {
      kind: "practice", slug: "2014-pumac-division-a-algebra-3",
      hints: [String.raw`Where have you seen a rule of the form $\frac{a+b}{1-ab}$? What does that suggest about $f(n)$?`],
      answer: "14", prompt: "Enter the value.",
      solution: String.raw`__A tangent.__ Let $\theta$ be the angle in $\left[0^\circ,90^\circ\right)$ with $\tan\theta=f(1)$. The rule with $y=1$ is $f(n+1)=\dfrac{f(n)+\tan\theta}{1-f(n)\tan\theta}$. Suppose $f(n)=\tan n\theta$ with $0\le n\theta<90^\circ$, for some $n\le10$. Then $f(n+1)=\tan(n+1)\theta$ by {{ref:thm-tan}}, and $(n+1)\theta<180^\circ$. The angle $(n+1)\theta$ cannot be $90^\circ$, where the denominator would be $0$, and cannot be in $\left(90^\circ,180^\circ\right)$, where the tangent is negative but $f(n+1)\ge0$. So $(n+1)\theta<90^\circ$, and by induction $f(n)=\tan n\theta$ with $n\theta<90^\circ$ for $n=0,\ldots,11$.

__The angle.__ $\tan6\theta=f(6)=1$ with $0\le6\theta<90^\circ$, so $6\theta=45^\circ$ and $\theta=7.5^\circ$. Then
$$\begin{aligned}&f(2)^2+f(10)^2=\tan^215^\circ+\tan^275^\circ\\&\quad=\left(2-\sqrt3\right)^2+\left(2+\sqrt3\right)^2=14.\end{aligned}$$`
    },
    "r-aime91": {
      kind: "practice", slug: "1991-aime-9",
      answer: "44", prompt: "Enter $m+n$.",
      solution: String.raw`Since $(\sec x+\tan x)(\sec x-\tan x)=1$, $\sec x-\tan x=\frac7{22}$. Adding and subtracting,
$$\begin{gathered}2\sec x=\frac{22}7+\frac7{22}=\frac{533}{154},\\2\tan x=\frac{22}7-\frac7{22}=\frac{435}{154},\end{gathered}$$
so $\cos x=\frac{308}{533}$ and $\tan x=\frac{435}{308}$, hence $\sin x=\tan x\cos x=\frac{435}{533}$. Then
$$\begin{aligned}\csc x+\cot x&=\frac{1+\cos x}{\sin x}=\frac{533+308}{435}\\&=\frac{841}{435}=\frac{29}{15},\end{aligned}$$
since $841=29^2$ and $435=29\cdot15$. So $m+n=44$.`
    },
    "r-aime95": {
      kind: "practice", slug: "1995-aime-7",
      answer: "27", prompt: "Enter $k+m+n$.",
      solution: String.raw`Let $u=\sin t+\cos t$, so $\sin t\cos t=\frac{u^2-1}2$. The first equation is $1+u+\frac{u^2-1}2=\frac54$, that is, $u^2+2u-\frac32=0$, so $u=-1\pm\frac{\sqrt{10}}2$. Since $|u|\le\sqrt2$ (A2.16.3), $u=\frac{\sqrt{10}}2-1$. Adding the two products,
$$\begin{aligned}&(1+\sin t)(1+\cos t)+(1-\sin t)(1-\cos t)\\&\quad=2+2\sin t\cos t,\end{aligned}$$
or directly, $(1-\sin t)(1-\cos t)=1-u+\sin t\cos t=\frac54-2u=\frac{13}4-\sqrt{10}$. So $m=13$, $n=4$, $k=10$, and $k+m+n=27$.`
    },
    "r-arml10": {
      kind: "practice", slug: "2010-arml-individual-6",
      hints: [String.raw`Exactly one pair among the four values is equal. Which pairs can be equal, and what do the other values do then?`],
      answer: "990", prompt: "Enter the sum.",
      solution: String.raw`All four values are finite, so $x$ is not a multiple of $90$, and exactly one pair of them is equal.

- $\sin x=\cos x$ at $x=45$ and $225$; there also $\tan x=\cot x=1$, so only two values. Rejected.
- $\tan x=\cot x$ means $\tan^2x=1$: $x=45$, $135$, $225$, $315$. At $135$ the values are $\frac{\sqrt2}2$, $-\frac{\sqrt2}2$, $-1$, $-1$, and at $315$ they are $-\frac{\sqrt2}2$, $\frac{\sqrt2}2$, $-1$, $-1$: three each. Accepted: $135$ and $315$.
- $\sin x=\tan x$ forces $\cos x=1$ (as $\sin x\ne0$), and $\cos x=\cot x$ forces $\sin x=1$: excluded.
- $\sin x=\cot x$ means $\sin^2x=\cos x$, so $\cos^2x+\cos x-1=0$ and $\cos x=\frac{\sqrt5-1}2$; then $\sin x=\pm\sqrt{\cos x}$, an angle $x_1$ in Quadrant I and its mirror image $360-x_1$. The values $\sin x$, $\cos x$, $\tan x$ are distinct (they have different squares), so there are three values.
- $\cos x=\tan x$ means $\cos^2x=\sin x$, so $\sin x=\frac{\sqrt5-1}2$: an angle $x_2$ in Quadrant I and $180-x_2$ in Quadrant II, again with three values.

The sum is $135+315+\left(x_1+360-x_1\right)+\left(x_2+180-x_2\right)=990$.`
    },
    "r-arml16": {
      kind: "practice", slug: "2016-arml-individual-7",
      hints: [String.raw`All three lengths are positive. Which of them can be the hypotenuse?`],
      answer: "2^(1/4)*(2-sqrt(2))/4", prompt: "Enter the area.",
      solution: String.raw`All three lengths are positive, so $x$ may be taken acute. Try each side as the hypotenuse.

- $\tan x$: then $\tan^2x=\sin^2x+\cos^2x=1$, so $x=45^\circ$ and the area is $\frac12\sin x\cos x=\frac14$.
- $\sin x$: then $\cos^2x+\tan^2x=\sin^2x<1$; with $c=\cos^2x$ this is $c+\frac{1-c}c=1-c$, that is, $2c^2-2c+1=0$, which has no real root.
- $\cos x$: then $\sin^2x+\tan^2x=\cos^2x$. With $u=\sin^2x$: $u+\frac u{1-u}=1-u$, so $2u^2-4u+1=0$ and $u=1-\frac{\sqrt2}2$ (the other root exceeds $1$). The legs are $\sin x$ and $\tan x$.

In the last case the area is
$$\begin{aligned}\frac12\sin x\tan x&=\frac{u}{2\sqrt{1-u}}=\frac{1-\frac{\sqrt2}2}{2\cdot2^{-1/4}}\\&=\frac{\sqrt[4]2\left(2-\sqrt2\right)}4\approx0.174.\end{aligned}$$

The least area is $\frac{\sqrt[4]2\left(2-\sqrt2\right)}4$, smaller than $\frac14$.`
    },
    "rp-tri": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that in every triangle $ABC$ with no right angle, $\tan A+\tan B+\tan C=\tan A\tan B\tan C$.`,
      solution: String.raw`No angle is $90^\circ$, so the three tangents are defined. Since $A+B=180^\circ-C$ is not $90^\circ$, $\tan(A+B)$ is defined and $1-\tan A\tan B\ne0$. By the reduction formula for $180^\circ-\theta$ and {{ref:thm-tan}},
$$\tan C=-\tan(A+B)=-\frac{\tan A+\tan B}{1-\tan A\tan B}.$$
Multiply by $1-\tan A\tan B$: $\tan C-\tan A\tan B\tan C=-\tan A-\tan B$, which rearranges to the identity.`
    },
    "ch-duke11": {
      kind: "practice", slug: "2011-duke-math-meet-individual-9",
      hints: [String.raw`What does the recurrence become if $a_1=\sin\theta$? What is $a_2$ then?`, String.raw`If $a_n=\sin\varphi_n$, what is $a_{n+1}$? What happens to the sequence once the angle passes $90^\circ$?`],
      answer: "sqrt(3)/2", prompt: "Enter the exact value.",
      solution: String.raw`__A sine.__ Every term is positive and every radicand $1-a_n^2$ is nonnegative, so $0<a_n\le1$; write $a_n=\sin\varphi_n$ with $0^\circ<\varphi_n\le90^\circ$, and $\theta=\varphi_1$, which is less than $90^\circ$ as $a_1<1$. Then $\sqrt{1-a_1^2}=\cos\theta$ and $\sqrt{1-a_n^2}=\cos\varphi_n$, and
$$a_{n+1}=\sin\varphi_n\cos\theta+\cos\varphi_n\sin\theta=\sin(\varphi_n+\theta).$$

__No turning back.__ While $(n+1)\theta\le90^\circ$, induction gives $\varphi_{n+1}=(n+1)\theta$. Suppose $k\theta\le90^\circ<(k+1)\theta$ and the sequence has a term $a_{k+2}$. Then $a_{k+1}=\sin(k+1)\theta$ with $(k+1)\theta$ in $\left(90^\circ,180^\circ\right)$, so $\varphi_{k+1}=180^\circ-(k+1)\theta$, and
$$a_{k+2}=\sin\left(180^\circ-k\theta\right)=\sin k\theta=a_k<a_{k+1},$$
contradicting the fact that the sequence increases. The sequence reaches $a_{20}$, so this cannot happen with $k\le18$: hence $19\theta\le90^\circ$, and $a_n=\sin n\theta$ for $n\le20$.

__The values.__ $a_{10}=\sin10\theta=\frac12$ with $10\theta<90^\circ$, so $10\theta=30^\circ$ and $\theta=3^\circ$. Then $a_{20}=\sin60^\circ=\frac{\sqrt3}2$.`
    },
    "ch-amc09": {
      kind: "practice", slug: "2009-amc-12a-25",
      hints: [String.raw`Of which angles are $a_1$ and $a_2$ the tangents? What is $a_3$ then?`, String.raw`How do the angles behind consecutive terms grow? Since the tangent repeats every $180^\circ$, what is all you need to track?`],
      answer: "A", prompt: "Enter the letter of your choice.",
      solution: String.raw`__Angles.__ If $a_n=\tan\theta_n$ and $a_{n+1}=\tan\theta_{n+1}$, the recursion is the tangent addition formula ({{ref:thm-tan}}): $a_{n+2}=\tan\left(\theta_n+\theta_{n+1}\right)$. So with $\theta_1=45^\circ$ and $\theta_2=30^\circ$, $\theta_{n+2}=\theta_n+\theta_{n+1}$ for as long as the terms are defined.

__Modulo $180^\circ$.__ In units of $15^\circ$, $\theta_1=3$ and $\theta_2=2$, and since the tangent has period $180^\circ=12$ units, only $\theta_n$ modulo $12$ matters. The sequence modulo $12$ is
$$\begin{gathered}3,2,5,7,0,7,7,2,9,11,8,7,\\3,10,1,11,0,11,11,10,9,7,4,11,\\3,2,\ldots\end{gathered}$$
It returns to $3,2$ after $24$ terms, so it has period $24$. The value $6$, at which a tangent would be undefined (and a denominator $1-a_na_{n+1}$ would be $0$), never occurs, so every term exists.

__The answer.__ $2009=24\cdot83+17$, so $\theta_{2009}\equiv\theta_{17}\equiv0$, and $a_{2009}=\tan0^\circ=0$: choice (A).`
    },
    "ch-amc04": {
      kind: "practice", slug: "2004-amc-12b-24",
      hints: [String.raw`With $\alpha=\angle DBE$ and $\beta=\angle DBC=\angle ABD$, what are $\angle CBE$ and $\angle ABE$?`, String.raw`What does the geometric progression say about $\tan\alpha$?`],
      answer: "B", prompt: "Enter the letter of your choice.",
      solution: String.raw`__The angles.__ The altitude $BD$ of the isosceles triangle bisects $\angle ABC$; let $\beta=\angle ABD=\angle DBC$ and $\alpha=\angle DBE$, with $\alpha>\beta$ because $E$ lies beyond $C$. Then $\angle CBE=\alpha-\beta$ and $\angle ABE=\alpha+\beta$, all acute.

__The geometric progression.__ $\tan(\alpha-\beta)\tan(\alpha+\beta)=\tan^2\alpha$. With $a=\tan\alpha$ and $b=\tan\beta$, {{ref:thm-tan}} gives
$$\begin{gathered}\frac{a^2-b^2}{1-a^2b^2}=a^2,\quad\text{so}\quad a^2-b^2=a^2-a^4b^2,\\b^2\left(a^4-1\right)=0.\end{gathered}$$
Since $b>0$, $a=1$ and $\alpha=45^\circ$.

__The arithmetic progression.__ $2\cot\left(45^\circ-\beta\right)=\cot45^\circ+\cot\beta$, that is, $\dfrac{2(1+b)}{1-b}=1+\dfrac1b=\dfrac{1+b}b$. Dividing by $1+b$, $2b=1-b$ and $b=\frac13$.

__The area.__ The right triangle $BDE$ has hypotenuse $10$ and a $45^\circ$ angle, so $BD=5\sqrt2$. Then $DC=BD\tan\beta=\frac{5\sqrt2}3$, and the area of $ABC$ is $BD\cdot DC=\frac{50}3$: choice (B).`
    },
    "ch-hmmt18": {
      kind: "practice", slug: "2018-hmmt-february-algebra-and-number-theory-6",
      hints: [String.raw`With $\alpha$ on the other side, how long can the vector $(\cos\beta+\cos\gamma,\ \sin\beta+\sin\gamma)$ be?`, String.raw`What condition on $\sin\alpha+\cos\alpha$ does that give? How small can $\cos\alpha$ be under it?`],
      answer: "(-1-sqrt(7))/4", prompt: "Enter the exact value.",
      solution: String.raw`__A necessary condition.__ Squaring and adding (A2.16.8), $(\cos\beta+\cos\gamma)^2+(\sin\beta+\sin\gamma)^2=2+2\cos(\beta-\gamma)\le4$. The equations make this $(1-\cos\alpha)^2+(1-\sin\alpha)^2=3-2(\sin\alpha+\cos\alpha)$, so
$$\sin\alpha+\cos\alpha\ge-\frac12.$$

__The smallest cosine.__ Let $c=\cos\alpha$. If $c<-\frac12$, the condition needs $\sin\alpha\ge-\frac12-c>0$, and the largest sine available is $\sqrt{1-c^2}$. So $1-c^2\ge\left(\frac12+c\right)^2$, that is, $8c^2+4c-3\le0$, which gives $c\ge\frac{-1-\sqrt7}4\approx-0.91$.

__Attained.__ At $c=\frac{-1-\sqrt7}4$ take $\sin\alpha=-\frac12-c=\frac{\sqrt7-1}4$; indeed $c^2+\sin^2\alpha=\frac{\left(8+2\sqrt7\right)+\left(8-2\sqrt7\right)}{16}=1$. Then $(1-\cos\alpha,1-\sin\alpha)$ has length exactly $2$, and $\beta=\gamma$ with $(\cos\beta,\sin\beta)=\frac12(1-\cos\alpha,1-\sin\alpha)$, a point of the unit circle, satisfies both equations. The smallest value is $\frac{-1-\sqrt7}4$.`
    },
    "ch-hmmt23": {
      kind: "practice", slug: "2023-hmmt-february-algebra-and-number-theory-3",
      hints: [String.raw`How do the two arguments compare, given $\sin^2x+\cos^2x=1$?`, String.raw`Between which multiples of $\frac\pi2$ does the argument lie?`],
      answer: "-3sqrt(3)/14", prompt: "Enter the exact value.",
      solution: String.raw`__One argument.__ Write $s=\sin^2x$ and $c=\cos^2x$, so $s+c=1$. Then $s^2=s(1-c)=s-sc$ and $c^2=c-sc$, so
$$1+c+s^2=2-sc,\qquad1+s+c^2=2-sc.$$
The two arguments are the same number $u=2-sc$.

__Its quadrant.__ $0\le sc=\sin^2x\cos^2x\le\frac14$ (A2.16.3), so $\frac74\le u\le2$. Since $\frac\pi2<1.58<\frac74$ and $2<\pi$, the angle $u$ (in radians) lies in Quadrant II, where the cosine is negative. Hence
$$\cos u=-\sqrt{1-\frac{169}{196}}=-\frac{\sqrt{27}}{14}=-\frac{3\sqrt3}{14}.$$`
    },
    "chp-cos": {
      kind: "practice", proof: true,
      problem: String.raw`Prove that if $\alpha+\beta+\gamma=180^\circ$, then
$$\begin{aligned}&\cos^2\alpha+\cos^2\beta+\cos^2\gamma\\&\quad+2\cos\alpha\cos\beta\cos\gamma=1.\end{aligned}$$`,
      hints: [String.raw`What is $\cos\gamma$ in terms of $\alpha$ and $\beta$? Which two terms contain it?`],
      solution: String.raw`By the reduction formula for $180^\circ-\theta$, $\cos\gamma=-\cos(\alpha+\beta)$. The two terms containing $\cos\gamma$ are
$$\begin{aligned}&\cos^2\gamma+2\cos\alpha\cos\beta\cos\gamma\\&\quad=\cos(\alpha+\beta)\left(\cos(\alpha+\beta)-2\cos\alpha\cos\beta\right)\\&\quad=-\cos(\alpha+\beta)\left(\cos\alpha\cos\beta+\sin\alpha\sin\beta\right)\\&\quad=-\cos(\alpha+\beta)\cos(\alpha-\beta),\end{aligned}$$
using {{ref:thm-cos}} twice. By the product formula (A2.16.5) this is $-\cos^2\alpha+\sin^2\beta$. Adding $\cos^2\alpha+\cos^2\beta$ leaves $\sin^2\beta+\cos^2\beta=1$.`
    }
  },
  review: { title: "Review Problems", items: ["r-ahsme99", "r-umd26", "r-ahsme83", "r-lehigh07", "r-lehigh10", "r-aime96", "r-amc24", "r-smt21", "r-pumac14", "r-aime91", "r-aime95", "r-arml10", "r-arml16", "rp-tri"] },
  challenge: { title: "Challenge Problems", items: ["ch-duke11", "ch-hmmt23", "ch-amc04", "ch-amc09", "ch-hmmt18", "ch-hmmt06", "chp-cos"] },
  marks: { hard: ["pp-10", "ch-amc09", "ch-hmmt18", "ch-hmmt06"] }
};
