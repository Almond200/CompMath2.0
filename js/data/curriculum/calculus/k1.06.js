// Calculus, Chapter K1.6: Largest and Smallest Values (calculus/K1.6). Written to curriculum/AUTHORING-STANDARD.md from
// curriculum/packets/K1.6.md. Markup as in geometry-2/g2.02.js. Every number is checked by
// tools/curriculum/verify/k1_06.py; figures by figures/k1_06.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["calculus/K1.6"] = {
  title: "Largest and Smallest Values",
  opening: { body: String.raw`You cut equal squares from the corners of a $9$ by $24$ sheet and fold up the sides to get an open box. How large can its volume be?

If the squares have side $x$, the box has the height $x$ and a base of $24-2x$ by $9-2x$. So the volume is
$$V(x)=x(24-2x)(9-2x)=4x^3-66x^2+216x.$$
AM-GM does not fit well here, because the three factors do not have a constant sum, and no clear choice of weights suggests itself. But $V$ is a cubic, and we know how to find where it turns:
$$V'(x)=12x^2-132x+216=12(x-2)(x-9).$$
Only $0\lt x\lt\tfrac92$ makes sense. There $V$ rises until $x=2$ and then falls. So the largest volume is $V(2)=2\cdot20\cdot5=200$.

{{item:c-open}}

That is the basic method. The rest of the chapter is about what can get in the way: the largest value may be at an end (K1.6.1), the first variable you think of may be a bad one (K1.6.2), the formula may be a fraction or contain square roots (K1.6.3), the variables may be tied together by an equation (K1.6.4 and K1.6.5), or there may be no formula yet, only a figure (K1.6.6). Section K1.6.7 asks when you should not use calculus at all.

### What you need

- Turning points and heights (K1.4.3), and the chain rule (K1.5.2).
- Completing the square and the vertex of a parabola (A1.5.2).
- AM-GM (A2.11.1) and Cauchy-Schwarz (A2.12.1), for the comparison in the last section.` },
  sections: {
    "K1.6.1": { body: String.raw`Where can the largest value of a function on an interval be? If $f'(x)>0$ at a point inside the interval, then the function is a little larger just to the right. If $f'(x)\lt0$, it is a little larger just to the left. So a point inside with $f'(x)\ne0$ cannot be the place of the largest value, and not of the smallest either. Few candidates remain.

:::theorem thm-candidates | Candidates for the largest and smallest value | extreme values on an interval; critical points
Let $f$ be continuous for $a\le x\le b$, so its graph has no gaps there. Then $f$ has a largest and a smallest value there, and each of them occurs
- at an end, $x=a$ or $x=b$, or
- at a point inside where $f'(x)=0$, or
- at a point inside where $f'(x)$ does not exist, such as a corner.
:::

That the two values exist is a fact about the real numbers, like the intermediate value theorem, and we take it as known. Once we know it, the work is short: make the list of candidates, compute their heights and compare. We do not even need to know where $f$ rises and falls.

{{fig:ends}}

In {{ref:fig:ends}} the function $f(x)=x^3-3x^2-9x+10$ is drawn for $-2\le x\le6$. It turns at $x=-1$ and $x=3$. The four candidates have the heights
$$\begin{aligned}f(-2)&=8,&f(-1)&=15,\\f(3)&=-17,&f(6)&=64.\end{aligned}$$
So the smallest value is $-17$, at a turning point, and the largest is $64$, at an end.

{{item:c-end}}

### Without ends

Often the variable runs over all $x>0$ or over all real numbers. Then a largest value may not exist. For example, $x+\tfrac1x$ for $x>0$ has no largest value. In this case look at the signs of the derivative. If $f'$ is negative before $x=c$ and positive after it, then $f$ falls and then rises, and $f(c)$ is the smallest value. In the opening this argument with the opposite signs gave the largest volume.

{{item:ex-range}}

{{item:ex-fold}}

### Practice

{{item:p-cubic}}

{{item:p-utah19}}

{{item:p-abs}}

{{item:p-cone}}` },
    "K1.6.2": { body: String.raw`Two choices are yours in every problem of this kind: which quantity you look at, and which variable you use. Good choices can save most of the work.

### A simpler quantity

If $f$ is positive, then $f$, $f^2$, $\sqrt f$ and $\ln f$ are largest at the same place, because squaring, taking roots and taking logarithms keep the order of positive numbers. And $f$ is largest where $\tfrac1f$ is smallest. So minimize the __square__ of a distance, and take the logarithm of a long product.

{{item:ex-dist}}

{{item:ex-prod}}

### A simpler variable

If an expression comes back again and again, give it a name and ask what values __it__ can take.

{{item:ex-amc20}}

{{item:c-range}}

{{item:ex-aime08}}

### Practice

{{item:p-mmaths15}}

{{item:p-col20}}

{{item:p-dist2}}

{{item:p-hmmt05}}

{{item:p-entropy}}` },
    "K1.6.3": { body: String.raw`Fractions and square roots have derivatives that look long. In both cases there is a way to keep the work short.

### The value of a fraction at its turning point

Let $f=\tfrac uv$. The numerator of the derivative is $u'v-uv'$. If it is $0$ and $v'\ne0$, then $\tfrac uv=\tfrac{u'}{v'}$.

:::theorem thm-uv | The value at a turning point of a fraction | turning point of a fraction; $u/v=u'/v'$
If $f=\dfrac uv$ has $f'(c)=0$ and $v'(c)\ne0$, then
$$f(c)=\frac{u'(c)}{v'(c)}.$$
:::

So the two unknowns, the place $c$ and the value $f(c)$, are tied together by a simple equation. Usually $\tfrac{u'}{v'}$ is easier to work with than $\tfrac uv$.

{{item:ex-uv}}

{{item:ex-hmmt06}}

### Two variables of the same degree

If every term of a fraction has the same degree in $x$ and $y$, then only the ratio $r=\tfrac xy$ matters. Divide by a power of $y$, and one variable is left.

{{item:ex-smt19}}

### Sums of square roots

A swimmer is $3$ miles from a straight shore, and the nearest point of the shore is $S$. A town lies on the shore, $5$ miles from $S$. The swimmer goes straight to a point $X$ between $S$ and the town, at $3$ miles per hour, and runs from there, at $5$ miles per hour. What is the shortest time?

{{fig:shore}}

With $x=SX$ the time is
$$T(x)=\frac{\sqrt{x^2+9}}3+\frac{5-x}5,\qquad T'(x)=\frac x{3\sqrt{x^2+9}}-\frac15.$$
This is $0$ when $\dfrac x{\sqrt{x^2+9}}=\dfrac35$. We could square, but there is a better way to read it. In {{ref:fig:shore}} the fraction is $\sin\varphi$, where $\varphi$ is the angle between the swimmer's path and the direct way to the shore. So $\sin\varphi=\tfrac35$. The triangle has the sides $3$, $\tfrac94$ and $\tfrac{15}4$, and $x=\tfrac94$. The time is
$$T=\frac{15}{12}+\frac{11}{20}=\frac95\text{ hours}.$$
For smaller $x$ the derivative is negative and for larger $x$ it is positive, so this is the shortest time. Notice that the distance to the town did not matter for the angle.

In the same way, a sum $\sqrt{x^2+a^2}+\sqrt{(c-x)^2+b^2}$ has the derivative $\sin\alpha-\sin\beta$ for two such angles. It is smallest when the angles are equal. That is the law of reflection, and the trick of reflecting a point gives the same answer without calculus.

### Practice

{{item:p-uv2}}

{{item:p-mbmt18}}

{{item:p-ratio2}}

{{item:p-island}}

{{item:p-root}}` },
    "K1.6.4": { body: String.raw`Often the variables are tied by a condition, such as $x^2-4y^2=4$. You can solve it for one variable. But sometimes this leads to ugly roots, and sometimes it is impossible. Implicit differentiation from Section K1.5.2 avoids it.

Suppose we want the extreme value of a quantity $S$ that depends on $x$ and $y$. Along the curve of the condition, $y$ is a function of $x$, and so is $S$. At an extreme value $S'=0$. The derivative of the condition is a second equation. Together they let us get rid of $y'$.

{{item:ex-lehigh20}}

{{item:ex-highest}}

The discriminant works because the equation is quadratic. The derivative also works when it is not. The challenge problems contain such a case.

{{item:ex-col21}}

Two warnings. First, the method finds candidates, and you still have to say why an extreme value exists. A closed curve such as an ellipse always has one. Second, at a point with a vertical tangent $y$ is not a function of $x$. If you worry about such a point, compute the value there as well.

{{item:c-why}}

### Practice

{{item:p-col18}}

{{item:p-sumcub}}

{{item:p-prodline}}

{{item:p-right}}` },
    "K1.6.5": { body: String.raw`With three or more variables, implicit differentiation becomes confusing. There is a cleaner way to write the same thing.

### One variable at a time

Take $f(x,y)=x^2+4xy-y^2$. If you hold $y$ fixed and let only $x$ move, you get a function of one variable with the derivative $2x+4y$. This is the __partial derivative__ of $f$ in $x$, written $f_x$. If only $y$ moves, you get $f_y=4x-2y$. There is nothing new to learn here: all other letters count as constants.

Now let both variables move along a curve, where $y$ is a function of $x$. Then $f$ changes with the rate
$$f_x+f_y\cdot y'.$$
You can check this term by term. For $4xy$ the product rule gives $4y+4xy'$, and the two parts are exactly the parts of $f_x$ and of $f_yy'$.

### The condition and the quantity

Let $g(x,y)=c$ be the condition and $f$ the quantity. At an extreme value both rates are $0$:
$$g_x+g_yy'=0,\qquad f_x+f_yy'=0.$$
If $g_y\ne0$, let $\lambda=\tfrac{f_y}{g_y}$. Then $f_y=\lambda g_y$, and the two equations give $f_x=-f_yy'=-\lambda g_yy'=\lambda g_x$. So the partial derivatives of $f$ are those of $g$, multiplied by the __same__ number $\lambda$.

{{ref:fig:level}} shows what this means. The curve is the condition, and each circle holds the points with the same value of $f=x^2+y^2$. Where a circle crosses the curve, you can move along the curve to a larger or a smaller circle. At an extreme value this is impossible, so the circle only touches the curve.

{{fig:level}}

With three or more variables, hold all but two fixed. The argument works for each pair, so the same $\lambda$ works for all variables.

:::theorem thm-lagrange | Lagrange multipliers | Lagrange multiplier; condition; partial derivative
Suppose $f$ has an extreme value under the condition $g=c$ at a point where not all partial derivatives of $g$ are $0$, and this point is not at the edge of the allowed region. Then there is a number $\lambda$ with
$$f_x=\lambda g_x,\quad f_y=\lambda g_y,\quad f_z=\lambda g_z,\ \ldots$$
at this point, with one equation for each variable.
:::

(For three or more variables we have used that one variable can be written as a function of the others near the point. This is true when its partial derivative of $g$ is not $0$, and we take it as known.)

The equations do not say whether the value is a largest one, a smallest one or neither. So a solution needs three parts: solve the equations, look at the edge, and say why an extreme value exists. For the last part, a closed region that stays within a bounded distance is enough, just as an interval with both ends was enough in {{ref:thm-candidates}}.

{{item:ex-smt24}}

{{item:c-lag}}

### Quantities of degree two

If $f$ and $g$ consist only of terms of degree $2$, there is a shortcut. Then $xf_x+yf_y+\cdots=2f$, because each term of degree $2$ is counted twice. The same holds for $g$. Multiply the equations by the variables and add them: $2f=\lambda\cdot2g$. So the value of $f$ is $\lambda c$, and $\lambda$ itself is what we want.

{{item:ex-smt11}}

### Two conditions

For two conditions $g=c$ and $h=d$ there are two multipliers: $f_x=\lambda g_x+\mu h_x$, and so on for each variable.

{{item:ex-aime24}}

When the conditions and the quantity are symmetric in the variables, expect an answer in which two of them are equal. But prove it, as here. It is not always true that all are equal.

### Practice

{{item:p-leh17}}

{{item:p-bmt13}}

{{item:p-leh26}}

{{item:p-sphere}}

{{item:p-twocond}}` },
    "K1.6.6": { body: String.raw`In geometry the formula is not given. You have to build it. First ask what moves. Then ask which __one__ number describes the motion. Three choices cover most problems.
- A point that moves on a line: use a length.
- A figure of fixed size that turns, or a point on a circle: use an angle.
- Sides in a fixed ratio: use the common factor, or its square.

{{item:ex-aime92}}

{{item:ex-aime16}}

{{item:ex-amc11}}

{{item:c-what}}

### Practice

{{item:p-col09}}

{{item:p-trap}}

{{item:p-cone2}}

{{item:p-angleview}}

{{item:p-aime09}}` },
    "K1.6.7": { body: String.raw`Calculus finds candidates and then needs an argument about ends and existence. An inequality proves the bound at once, but you must see the right one. So each helps the other.

### Calculus finds the weights

{{item:ex-split}}

{{item:ex-bmt26}}

### One look at the problem first

{{item:c-tool}}

Here is a short guide.
- A sum of positive terms whose product is constant, or a product whose sum is constant: AM-GM.
- A sum of square roots with a linear condition, or a linear expression with a condition on squares: Cauchy-Schwarz.
- Square roots that look like distances or like the law of cosines: a picture.
- A restricted variable, a formula with pieces, or terms that do not fit together: the derivative.
- Several variables and no idea: Lagrange, to find the case of equality, and then one of the others for the proof.

{{item:ex-mmaths26}}

### Practice

{{item:p-ahsme93}}

{{item:p-amgm3}}

{{item:p-cs3}}

{{item:p-hmmt17}}

{{item:p-prove}}` },
  },
  close: { body: String.raw`### What this chapter established

- On a closed interval the extreme values are at the ends, where $f'=0$, or at corners. Compare the heights of these candidates (K1.6.1).
- You may look at $f^2$, $\ln f$ or $\tfrac1f$ instead of a positive $f$, and you may rename an expression that repeats. Then find the range of the new variable (K1.6.2).
- At a turning point of $\tfrac uv$ the value is $\tfrac{u'}{v'}$ (K1.6.3).
- With a condition, differentiate the condition and the quantity together (K1.6.4). With more variables, use the multipliers of Lagrange, $f_x=\lambda g_x$ and so on (K1.6.5).
- In geometry, describe the motion by one length or one angle (K1.6.6).
- The derivative finds the case of equality, and the classical inequalities give the short proof (K1.6.7).

### Signals to look for

- "Maximum" or "minimum" with a variable in a fixed interval: check the ends first.
- The same block appears twice: rename it, and find its range.
- A fraction whose numerator and denominator are both simple: use $\tfrac uv=\tfrac{u'}{v'}$.
- Every term has the same degree: work with the ratio.
- A condition that you cannot solve for one variable: implicit differentiation or Lagrange.
- A figure of fixed size that turns: use the angle.
- AM-GM gives a bound, but its case of equality is not allowed: the answer is at an end.

### Where this goes next

Chapter K1.7 looks at the second derivative. It tells on which side of its tangent a curve lies, and so it proves inequalities for many variables at once. There the candidates of this chapter appear as the points where the tangent is drawn.

### Reference cards

- [[derivative-extremum]] Extreme values from the derivative, with the ends
- [[lagrange-multipliers]] One multiplier for each condition
- [[vertex-form]] The extreme value of a quadratic without a derivative
- [[am-gm]] Sums and products of positive numbers
- [[cauchy-schwarz]] Sums of products, and sums of square roots` },
  items: {
    "c-open": {
      kind: "checkpoint",
      q: String.raw`The sheet is a square with side $12$ instead. What is the largest volume?`,
      answer: "128",
      solution: String.raw`$V(x)=x(12-2x)^2=4x^3-48x^2+144x$, and $V'(x)=12x^2-96x+144=12(x-2)(x-6)$. For $0\lt x\lt6$ the volume rises until $x=2$ and then falls. $V(2)=2\cdot64=128$.`,
    },
    "c-end": {
      kind: "checkpoint",
      q: String.raw`What is the largest value of $x^3-12x$ for $0\le x\le3$?`,
      choices: [String.raw`$16$, because the derivative is $0$ at $x=-2$`, String.raw`$0$, at $x=0$`, String.raw`$-9$, at $x=3$`, String.raw`$-16$, because the derivative is $0$ at $x=2$`],
      answer: "B",
      solution: String.raw`The derivative $3x^2-12$ is $0$ at $x=\pm2$, and only $x=2$ lies in the interval. The candidates are $0$, $2$ and $3$ with the heights $0$, $-16$ and $-9$. The largest is $0$, at the left end. Choice (A) uses a point outside the interval. Choice (D) is the smallest value, not the largest.`,
    },
    "ex-range": {
      kind: "example",
      slug: "2013-bmt-geometry-7",
      title: String.raw`A range needs both values`,
      solution: String.raw`Since $3^2+4^2=5^2$, the angle at $A$ is right. Let $AP=p$ and $AQ=q$. The triangle $ABC$ has area $6$, so $\tfrac12pq=3$ and $pq=6$. The midpoint of $PQ$ has the distance $x=\tfrac q2$ from $AB$ and $y=\tfrac p2$ from $AC$. So
$$2y+3x=p+\frac{3q}2=p+\frac9p.$$
What can $p$ be? From $q\le3$ we get $p\ge2$, and $P$ lies on $AB$, so $p\le4$. The derivative $1-\tfrac9{p^2}$ is $0$ at $p=3$. The candidates are
$$f(2)=\tfrac{13}2,\qquad f(3)=6,\qquad f(4)=\tfrac{25}4.$$
The function takes all values in between, so the range is $\left[6,\tfrac{13}2\right]$.

AM-GM would have found the $6$, but it says nothing about the other end of the range.`,
    },
    "ex-fold": {
      kind: "example",
      slug: "2005-hmmt-february-geometry-6",
      title: String.raw`The formula changes on the way`,
      solution: String.raw`Let the fold be parallel to $BC$ and cut off at $A$ a small triangle that is similar to $ABC$ with the ratio $t$, where $0\lt t\lt1$. Folding lays this small triangle, the flap, onto the rest. The area of the figure is $1$ minus the area that is covered twice.

The flap has the area $t^2$. Its tip reaches beyond $BC$ when $t>\tfrac12$, as in {{ref:fig:fold}}. The part beyond $BC$ is similar to $ABC$ again. Its height is $t-(1-t)=2t-1$ times the height of $ABC$, so its area is $(2t-1)^2$. Therefore the area covered twice is at most
$$d(t)=\begin{cases}t^2&\text{for }t\le\tfrac12,\\t^2-(2t-1)^2&\text{for }t\ge\tfrac12.\end{cases}$$
It is exactly $d(t)$ if the angles at $B$ and $C$ are not obtuse, so that the flap does not stick out at the sides.

{{fig:fold}}

The first formula rises up to $\tfrac14$ at $t=\tfrac12$. The second is $-3t^2+4t-1$ with the derivative $4-6t$. So $d$ goes on rising until $t=\tfrac23$ and then falls. Its largest value is $d\left(\tfrac23\right)=\tfrac49-\tfrac19=\tfrac13$. The smallest area of the figure is $\tfrac23$.

Every triangle has a side with two angles that are not obtuse, so this value is reached.`,
    },
    "p-cubic": {
      kind: "practice",
      problem: String.raw`Find the largest value of $2x^3-9x^2+12x$ for $0\le x\le3$.`,
      answer: "9",
      solution: String.raw`The derivative is $6x^2-18x+12=6(x-1)(x-2)$. The candidates $0,1,2,3$ have the heights $0$, $5$, $4$ and $9$. The largest value is $9$, at the right end.`,
    },
    "p-utah19": {
      kind: "practice",
      slug: "2019-utah-state-math-contest-senior-9",
      answer: "E",
      prompt: String.raw`Enter the letter of your choice.`,
      solution: String.raw`Let $c$ be the length used for the circle. Its radius is $\tfrac c{2\pi}$, so the total area is
$$f(c)=\frac{c^2}{4\pi}+\frac{(50-c)^2}{16}.$$
The derivative $\tfrac c{2\pi}-\tfrac{50-c}8$ is negative for small $c$ and positive for large $c$. It is $0$ for $c=\tfrac{50\pi}{4+\pi}\approx22$. So the pieces are about $22$ and $28$ inches, choice (e).

The __largest__ total area is at an end: use the whole wire for the circle.`,
    },
    "p-abs": {
      kind: "practice",
      problem: String.raw`Find the smallest value of $|x^2-4|+2x$ for all real $x$.`,
      answer: "-4",
      solution: String.raw`The corners are at $x=\pm2$. For $|x|\ge2$ the function is $x^2+2x-4$ with the derivative $2x+2$. It falls for $x\le-2$ and rises for $x\ge2$. For $|x|\le2$ it is $4+2x-x^2$ with the derivative $2-2x$, which is $0$ at $x=1$. So the function falls until $x=-2$, rises to $x=1$, falls to $x=2$, and rises after that. The two low points are the corners: $f(-2)=-4$ and $f(2)=4$. The smallest value is $-4$.`,
    },
    "p-cone": {
      kind: "practice",
      problem: String.raw`Two positive numbers have the sum $15$. What is the largest possible value of the product of one of them and the square of the other?`,
      answer: "500",
      solution: String.raw`Let $f(x)=x^2(15-x)=15x^2-x^3$ for $0\lt x\lt15$. The derivative is $30x-3x^2=3x(10-x)$. So $f$ rises until $x=10$ and then falls. $f(10)=100\cdot5=500$.`,
    },
    "ex-dist": {
      kind: "example",
      slug: "2017-utah-state-math-contest-senior-36",
      title: String.raw`The square of a distance`,
      solution: String.raw`A point on the parabola is $(x,x^2)$. The square of its distance from $\left(16,\tfrac12\right)$ is
$$\begin{aligned}D(x)&=(x-16)^2+\left(x^2-\tfrac12\right)^2\\&=x^4-32x+256\tfrac14.\end{aligned}$$
The terms with $x^2$ cancel. The derivative $4x^3-32$ is negative for $x\lt2$ and positive for $x>2$. So the nearest point is $(2,4)$, and
$$D(2)=16-64+256\tfrac14=208\tfrac14=\tfrac{833}4.$$
Since $833=49\cdot17$, the distance is $\tfrac72\sqrt{17}$, choice (a).

There is a check for every problem with a shortest distance. The segment to the nearest point must be perpendicular to the curve. Here its slope is $\tfrac{4-1/2}{2-16}=-\tfrac14$, and the tangent at $x=2$ has the slope $4$.`,
    },
    "ex-prod": {
      kind: "example",
      title: String.raw`Logarithms for a product`,
      problem: String.raw`For $0\lt x\lt1$, where is $x^3(1-x)^7$ largest?`,
      solution: String.raw`Take the logarithm: $3\ln x+7\ln(1-x)$. Its derivative is
$$\frac3x-\frac7{1-x}.$$
This falls, so there is only one turning point, where $3(1-x)=7x$, that is, $x=\tfrac3{10}$.

In general $x^a(1-x)^b$ is largest at $x=\tfrac a{a+b}$. If you have seen $3$ successes in $10$ independent trials, then $\tfrac3{10}$ is the success rate that makes this result most likely.`,
    },
    "ex-amc20": {
      kind: "example",
      slug: "2020-amc-12b-22",
      title: String.raw`The same fraction twice`,
      solution: String.raw`The expression is
$$\frac{2^t\cdot t-3t^2}{4^t}=\frac t{2^t}-3\left(\frac t{2^t}\right)^2.$$
With $s=\tfrac t{2^t}$ it is $s-3s^2$. Its derivative $1-6s$ is $0$ at $s=\tfrac16$, where the value is $\tfrac16-\tfrac1{12}=\tfrac1{12}$.

Is there a $t$ with $\tfrac t{2^t}=\tfrac16$? At $t=0$ the value of $\tfrac t{2^t}$ is $0$ and at $t=1$ it is $\tfrac12$. So it is $\tfrac16$ somewhere between. The largest value is $\tfrac1{12}$, choice (C).

Without the new variable you would have to solve an equation with $t$, $2^t$ and $4^t$.`,
    },
    "c-range": {
      kind: "checkpoint",
      q: String.raw`To find the smallest value of $\cos^2x+4\cos x$, you put $c=\cos x$. What is the smallest value?`,
      choices: [String.raw`$-4$, at $c=-2$`, String.raw`$-3$, at $c=-1$`, String.raw`$0$, at $c=0$`, String.raw`There is no smallest value.`],
      answer: "B",
      solution: String.raw`The variable $c$ takes only the values from $-1$ to $1$. For them the derivative $2c+4$ is positive. So the smallest value is at the left end: $1-4=-3$. Choice (A) forgets to ask what $c$ can be.`,
    },
    "ex-aime08": {
      kind: "example",
      slug: "2008-aime-i-14",
      title: String.raw`One length controls the picture`,
      solution: String.raw`Let $O$ be the center. The point $C$ decides everything, so use $x=OC>9$. The lines $OT$ and $AP$ are both perpendicular to $CT$. So the triangles $CAP$ and $COT$ are similar, and
$$AP=9\cdot\frac{x-9}x=9-\frac{81}x.$$
The number $\tfrac9x$ comes back in the angle at $A$, too: $\cos\angle CAP=\cos\angle COT=\tfrac9x$. So let $s=\tfrac9x$ with $0\lt s\lt1$. Then $AP=9(1-s)$ and $\cos\angle BAP=-s$. The law of cosines in triangle $ABP$ gives
$$\begin{aligned}BP^2&=18^2+81(1-s)^2+2\cdot18\cdot9(1-s)s\\&=405+162s-243s^2.\end{aligned}$$
The derivative $162-486s$ is $0$ at $s=\tfrac13$, which is allowed. So $m^2=405+54-27=432$.`,
    },
    "p-mmaths15": {
      kind: "practice",
      slug: "2015-mmaths-individual-9",
      answer: "-17/8",
      solution: String.raw`With $c=\cos x$ the function is $2c^2-1+3c$ for $-1\le c\le1$. The derivative $4c+3$ is $0$ at $c=-\tfrac34$, and this is allowed. The value there is $\tfrac98-1-\tfrac94=-\tfrac{17}8$. The ends give $4$ and $-2$, so $-\tfrac{17}8$ is the smallest value.`,
    },
    "p-col20": {
      kind: "practice",
      slug: "2020-columbus-state-tournament-32",
      answer: "E",
      prompt: String.raw`Enter the letter of your choice.`,
      solution: String.raw`The first term is $-\cos2x$. With $c=\cos x$ we get $f=-2c^2-3c+1$ for $-1\le c\le1$. The parabola opens downward, so its smallest value is at an end. The ends give $2$ at $c=-1$ and $-4$ at $c=1$. The smallest value is $-4$, choice (E).

The point $c=-\tfrac34$ with derivative $0$ gives the largest value.`,
    },
    "p-dist2": {
      kind: "practice",
      problem: String.raw`Find the smallest distance between the point $(0,6)$ and a point of the curve $y=\dfrac{x^2}4$.`,
      answer: "2sqrt(5)",
      solution: String.raw`The square of the distance is $x^2+\left(\tfrac{x^2}4-6\right)^2$. Use $u=\tfrac{x^2}4\ge0$. Then it is $4u+(u-6)^2=u^2-8u+36$. This is smallest at $u=4$, with the value $20$. So the distance is $2\sqrt5$.`,
    },
    "p-hmmt05": {
      kind: "practice",
      slug: "2005-hmmt-february-algebra-7",
      answer: "2sqrt(2)-2",
      hints: [String.raw`How are $x+\tfrac2x$ and $x^2+\tfrac4{x^2}$ related?`],
      solution: String.raw`Divide by $x$: the expression is
$$x+\frac2x-\sqrt{x^2+\frac4{x^2}}.$$
Let $t=x+\tfrac2x$. Then $x^2+\tfrac4{x^2}=t^2-4$. The derivative $1-\tfrac2{x^2}$ shows that $t$ is smallest at $x=\sqrt2$, so $t\ge2\sqrt2$.

Now look at $g(t)=t-\sqrt{t^2-4}$. Its derivative $1-\tfrac t{\sqrt{t^2-4}}$ is negative, since $\sqrt{t^2-4}\lt t$. So $g$ falls, and it is largest at the left end: $g(2\sqrt2)=2\sqrt2-2$.`,
    },
    "p-entropy": {
      kind: "practice",
      problem: String.raw`For $x>0$, find the place $x$ where $\dfrac{x^3}{(x+2)^5}$ is largest.`,
      answer: "3",
      solution: String.raw`The logarithm is $3\ln x-5\ln(x+2)$, with the derivative
$$\frac3x-\frac5{x+2}=\frac{6-2x}{x(x+2)}.$$
It is positive for $x\lt3$ and negative for $x>3$.`,
    },
    "ex-uv": {
      kind: "example",
      title: String.raw`Short algebra for a fraction`,
      problem: String.raw`Find the smallest value of $\dfrac{x^2+8}{x+1}$ for $x>-1$.`,
      solution: String.raw`At a turning point the value is $\tfrac{2x}1$. So we need
$$\frac{x^2+8}{x+1}=2x,\qquad\text{that is,}\qquad x^2+2x-8=0.$$
This gives $x=2$, since $x=-4$ is not allowed. The value is $2x=4$. Near $x=-1$ and for large $x$ the fraction is as large as you want, so $4$ is the smallest value.`,
    },
    "ex-hmmt06": {
      kind: "example",
      slug: "2006-hmmt-february-algebra-10",
      title: String.raw`Simplify first, then differentiate`,
      solution: String.raw`The exponents are symmetric around $3$. Divide the numerator and the denominator by $x^3$:
$$\frac{x-\frac1x}{x^3-\frac1{x^3}+2}.$$
Let $t=x-\tfrac1x$. For $x>1$ it takes every positive value. Since $t^3=x^3-\tfrac1{x^3}-3t$, the fraction is
$$f(t)=\frac t{t^3+3t+2}\qquad(t>0).$$
At a turning point its value is $\tfrac1{3t^2+3}$. So $t(3t^2+3)=t^3+3t+2$, which is $2t^3=2$, and $t=1$. The value is $\tfrac16$.

For $t$ near $0$ and for large $t$ the fraction is close to $0$. So $\tfrac16$ is the largest value.`,
    },
    "ex-smt19": {
      kind: "example",
      slug: "2019-smt-algebra-7",
      title: String.raw`Only the ratio matters`,
      solution: String.raw`Divide by $y^2$ and let $r=\tfrac xy>1$:
$$f(r)=\frac{5r^2-2r+1}{r^2-1}.$$
At a turning point the value is $\tfrac{10r-2}{2r}=5-\tfrac1r$. So
$$5r^2-2r+1=\left(5-\tfrac1r\right)(r^2-1)=5r^2-r-5+\tfrac1r.$$
This gives $6-r-\tfrac1r=0$, or $r^2-6r+1=0$. The solution with $r>1$ is $r=3+2\sqrt2$, and $\tfrac1r=3-2\sqrt2$. The value is $5-\tfrac1r=2+2\sqrt2$. Near $r=1$ the fraction is as large as you want, and for large $r$ it is close to $5$, which is more than $2+2\sqrt2\approx4.83$. So this is the smallest value.`,
    },
    "p-uv2": {
      kind: "practice",
      problem: String.raw`Find the smallest value of $\dfrac{x^2+5}{x+2}$ for $x>-2$.`,
      answer: "2",
      solution: String.raw`At a turning point the value is $2x$. So $x^2+5=2x^2+4x$, or $x^2+4x-5=0$, and $x=1$. The value is $2$.`,
    },
    "p-mbmt18": {
      kind: "practice",
      slug: "2018-mbmt-upper-algebra-8",
      answer: "5sqrt(2)",
      solution: String.raw`Let $t=a+\tfrac8a$. The derivative $1-\tfrac8{a^2}$ shows that $t$ is smallest at $a=\sqrt8$, so $t\ge2\sqrt8=4\sqrt2$.

The expression is $g(t)=t+\tfrac8t$ with the derivative $1-\tfrac8{t^2}$. This is positive for $t>\sqrt8$, so on our range $g$ only rises. Its smallest value is at the end: $g(4\sqrt2)=4\sqrt2+\sqrt2=5\sqrt2$.

If you use AM-GM on $t+\tfrac8t$ you get $4\sqrt2$. But that needs $t=\sqrt8$, which is not possible.`,
    },
    "p-ratio2": {
      kind: "practice",
      problem: String.raw`For positive $x$ and $y$, find the largest value of $\dfrac{xy+2y^2}{x^2+5y^2}$.`,
      answer: "1/2",
      solution: String.raw`Let $r=\tfrac xy>0$. The fraction is $\tfrac{r+2}{r^2+5}$. At a turning point its value is $\tfrac1{2r}$, so $2r(r+2)=r^2+5$, or $r^2+4r-5=0$, and $r=1$. The value is $\tfrac12$. At $r=0$ it is only $\tfrac25$, and for large $r$ it is close to $0$.`,
    },
    "p-island": {
      kind: "practice",
      problem: String.raw`A hiker is in the desert, $6$ miles from a straight road. She wants to get to a point on the road that is $10$ miles from the nearest point of the road. She walks $3$ miles per hour in the desert and $5$ miles per hour on the road. What is the shortest possible time, in hours?`,
      answer: "18/5",
      solution: String.raw`As in the text, the best path in the desert makes an angle $\varphi$ with the direct way to the road, where $\sin\varphi=\tfrac35$. The triangle has the sides $6$, $\tfrac92$ and $\tfrac{15}2$. Since $\tfrac92\lt10$, this is possible. The time is $\tfrac{15/2}3+\tfrac{10-9/2}5=\tfrac52+\tfrac{11}{10}=\tfrac{18}5$.`,
    },
    "p-root": {
      kind: "practice",
      problem: String.raw`Find the largest value of $x+\sqrt{32-x^2}$.`,
      answer: "8",
      solution: String.raw`The function is defined for $-\sqrt{32}\le x\le\sqrt{32}$. The derivative $1-\tfrac x{\sqrt{32-x^2}}$ is $0$ when $\sqrt{32-x^2}=x$, so $x=4$. The value is $4+4=8$. The ends give $\pm\sqrt{32}$, which is less than $8$.`,
    },
    "ex-lehigh20": {
      kind: "example",
      slug: "2020-lehigh-math-contest-23",
      title: String.raw`Two derivatives, one equation`,
      solution: String.raw`The sum of the logarithms says $(x+2y)(x-2y)=4$, so $x^2-4y^2=4$. Both $x+2y$ and $x-2y$ are positive, so $x>0$.

We want the smallest value of $S=x-y$. Here it is easier to think of $x$ as a function of $y$. At the smallest value $S'=x'-1=0$, so $x'=1$. The derivative of the condition is
$$2xx'-8y=0.$$
With $x'=1$ this is $x=4y$. Then $16y^2-4y^2=4$, $y=\tfrac1{\sqrt3}$ and $x=\tfrac4{\sqrt3}$ (because $x>0$). So $S=\tfrac3{\sqrt3}=\sqrt3$.

Is this the smallest value? On the curve $x=2\sqrt{1+y^2}$, which is nearly $2|y|$ when $|y|$ is large. So $S$ is large at both far ends, and a smallest value exists. It must be at the only candidate.`,
    },
    "ex-highest": {
      kind: "example",
      title: String.raw`The highest point of a curve`,
      problem: String.raw`Find the largest $y$ for which there is a point $(x,y)$ on the curve $x^2-xy+y^2=27$.`,
      solution: String.raw`At the highest point the tangent is horizontal, so $y'=0$. The derivative of the equation is $2x-y-xy'+2yy'=0$. With $y'=0$ we get $y=2x$. Then $x^2-2x^2+4x^2=27$, so $x=\pm3$ and $y=\pm6$. The largest $y$ is $6$.

You can check this with the discriminant. As a quadratic in $x$, the equation has real solutions only for $y^2-4(y^2-27)\ge0$, so $y^2\le36$.`,
    },
    "ex-col21": {
      kind: "example",
      slug: "2021-columbus-state-tournament-23",
      title: String.raw`Nearest point of an ellipse`,
      solution: String.raw`Let $S=x^2+y^2$. At an extreme value $S'=2x+2yy'=0$, so $yy'=-x$. The derivative of the condition is
$$6x+4y+4xy'+12yy'=0.$$
Multiply by $y$ and replace $yy'$ by $-x$:
$$6xy+4y^2-4x^2-12xy=0,$$
which is $2x^2+3xy-2y^2=0$.
This factors as $(2x-y)(x+2y)=0$.
- If $y=2x$, the condition is $35x^2=7$, and $S=5x^2=1$.
- If $x=-2y$, it is $10y^2=7$, and $S=5y^2=\tfrac72$.

The curve is an ellipse, so a nearest and a farthest point exist. The smallest value is $1$, choice (A). The two directions are perpendicular, since they are the axes of the ellipse.`,
    },
    "c-why": {
      kind: "checkpoint",
      q: String.raw`On the curve $xy=1$ you look for the extreme values of $S=x+y$. The derivatives give $y'=-1$ and $y+xy'=0$, so $y=x$. What follows?`,
      choices: [String.raw`$S$ has the largest value $2$ and the smallest value $-2$`, String.raw`$2$ is the smallest value of $S$ for $x>0$, and $-2$ is the largest for $x\lt0$`, String.raw`$S$ lies between $-2$ and $2$`, String.raw`There is a mistake, because $2>-2$.`],
      answer: "B",
      solution: String.raw`The curve has two separate branches, and both go on forever. On the branch with $x>0$ the sum is large at both far ends, so $2$ is its smallest value there. On the other branch the signs are reversed. The candidates are right, but they are neither the largest nor the smallest value of $S$ overall.`,
    },
    "p-col18": {
      kind: "practice",
      slug: "2018-columbus-state-tournament-38",
      answer: "D",
      prompt: String.raw`Enter the letter of your choice.`,
      solution: String.raw`With $S=x^2+y^2$ we have $yy'=-x$ at an extreme value. The condition gives $8x-6y-6xy'+8yy'=0$. Multiply by $y$ and use $yy'=-x$:
$$8xy-6y^2+6x^2-8xy=0,\qquad\text{so}\qquad x^2=y^2.$$
For $y=x$ the condition is $2x^2=7$ and $S=7$. For $y=-x$ it is $14x^2=7$ and $S=1$. The sum is $8$, choice (D).`,
    },
    "p-sumcub": {
      kind: "practice",
      problem: String.raw`Positive numbers $x$ and $y$ satisfy $x^3+y^3=16$. Find the largest value of $x+y$.`,
      answer: "4",
      solution: String.raw`At the largest value $1+y'=0$. The condition gives $3x^2+3y^2y'=0$. So $x^2=y^2$, $x=y$, and $2x^3=16$. Then $x=y=2$ and the sum is $4$. At the ends, where $x=0$ or $y=0$, the sum is $\sqrt[3]{16}\approx2.5$.`,
    },
    "p-prodline": {
      kind: "practice",
      problem: String.raw`Positive numbers $x$ and $y$ satisfy $x+y+xy=24$. Find the smallest value of $x+4y$.`,
      answer: "15",
      solution: String.raw`At the smallest value $1+4y'=0$, so $y'=-\tfrac14$. The condition gives $1+y'+y+xy'=0$, that is, $1+y=\tfrac14(1+x)$. The condition also says $(1+x)(1+y)=25$. So $(1+x)^2=100$, $x=9$ and $y=\tfrac32$. The value is $9+6=15$.

The ends are $y$ near $0$ with $x$ near $24$, and $x$ near $0$ with $4y$ near $96$. Both give more.`,
    },
    "p-right": {
      kind: "practice",
      problem: String.raw`Find the largest $x$ for which there is a point $(x,y)$ on the curve $x^2+2xy+3y^2=6$.`,
      answer: "3",
      solution: String.raw`Take $x$ as a function of $y$. At the point farthest to the right $x'=0$. The derivative is $2xx'+2x'y+2x+6y=0$, so $x=-3y$. Then $9y^2-6y^2+3y^2=6$, $y=\pm1$, and the largest $x$ is $3$.`,
    },
    "ex-smt24": {
      kind: "example",
      slug: "2024-smt-algebra-8",
      title: String.raw`Four equations of the same kind`,
      solution: String.raw`The condition is $a_1^2+a_2^2+a_3^2+a_4^2=1$. The equations are
$$\begin{aligned}18a_1^2&=2\lambda a_1,&24a_2^2&=2\lambda a_2,\\36a_3^2&=2\lambda a_3,&72a_4^2&=2\lambda a_4.\end{aligned}$$
If all $a_i$ are positive, then $a_1=\tfrac\lambda9$, $a_2=\tfrac\lambda{12}$, $a_3=\tfrac\lambda{18}$ and $a_4=\tfrac\lambda{36}$. So they are in the ratio $4:3:2:1$. Write them as $4k,3k,2k,k$. The condition gives $30k^2=1$. The value is
$$\begin{aligned}&6\cdot64k^3+8\cdot27k^3+12\cdot8k^3+24k^3\\&\quad=720k^3=\frac{24}{\sqrt{30}}=\frac{4\sqrt{30}}5\approx4.38.\end{aligned}$$

Now the edge, where some $a_i$ are $0$. There we have the same problem with fewer variables. The general pattern is easy to see: with the coefficients $w_i$, the candidates are $a_i=\tfrac k{w_i}$, and the value is $\left(\sum\tfrac1{w_i^2}\right)^{-1/2}$. With fewer terms the sum is smaller, so the value is larger. So the smallest value is $\tfrac{4\sqrt{30}}5$.`,
    },
    "c-lag": {
      kind: "checkpoint",
      q: String.raw`To find the extreme values of $f=x^3+y^3$ for $x^2+y^2=1$ with $x,y\ge0$, you solve $3x^2=2\lambda x$ and $3y^2=2\lambda y$ with $x,y>0$ and get $x=y=\tfrac1{\sqrt2}$ and $f=\tfrac1{\sqrt2}$. What is $\tfrac1{\sqrt2}$?`,
      choices: [String.raw`The largest value of $f$`, String.raw`The smallest value of $f$`, String.raw`Neither of them`, String.raw`The only value of $f$`],
      answer: "B",
      solution: String.raw`At the edge, $(1,0)$ and $(0,1)$ give $f=1$, which is larger. So $1$ is the largest value and $\tfrac1{\sqrt2}$ the smallest. The equations alone do not tell you this.`,
    },
    "ex-smt11": {
      kind: "example",
      slug: "2011-smt-algebra-8",
      title: String.raw`The multiplier is the answer`,
      solution: String.raw`The fraction does not change if all four numbers are multiplied by the same factor. So we may require $a^2+b^2+c^2+d^2=1$ and look for the largest value of $f=ab+bc+cd$. This value is $\lambda$. With $\mu=2\lambda$ the equations are
$$b=\mu a,\quad a+c=\mu b,\quad b+d=\mu c,\quad c=\mu d.$$
If $a=0$, then $b=0$, then $c=0$ and $d=0$, which is not allowed. So we may scale again and take $a=1$. Then $b=\mu$, $c=\mu^2-1$ and $d=\mu c-b=\mu^3-2\mu$. The last equation is
$$\mu^2-1=\mu^4-2\mu^2,\qquad\mu^4-3\mu^2+1=0.$$
So $\mu^2=\tfrac{3\pm\sqrt5}2$. The largest solution is $\mu=\tfrac{1+\sqrt5}2$, since its square is $\tfrac{3+\sqrt5}2$. The largest value is $\lambda=\tfrac\mu2=\tfrac{1+\sqrt5}4$.

It exists, because the four numbers lie on a sphere, which is closed and bounded and has no edge.`,
    },
    "ex-aime24": {
      kind: "example",
      slug: "2024-aime-i-15",
      title: String.raw`Two edges must be equal`,
      solution: String.raw`A box with the edges $a$, $b$, $c$ fits into a sphere whose diameter is its space diagonal. So $4r^2$ is the largest value of $a^2+b^2+c^2$ under the conditions $ab+bc+ca=27$ and $abc=23$. Since $a^2+b^2+c^2=(a+b+c)^2-54$, look for the largest sum $a+b+c$. The equations are
$$\begin{aligned}1&=\lambda(b+c)+\mu bc,\\1&=\lambda(a+c)+\mu ac,\\1&=\lambda(a+b)+\mu ab.\end{aligned}$$
Subtract the second from the first: $0=(b-a)(\lambda+\mu c)$. So $a=b$ or $\lambda+\mu c=0$. In the same way $b=c$ or $\lambda+\mu a=0$, and $a=c$ or $\lambda+\mu b=0$. If all three edges were different, all three sums would be $0$. Then $\mu a=\mu b$ gives $\mu=0$ and $\lambda=0$, which contradicts the first equation. So two edges are equal.

Say $a=b$. Then $a^2+2ac=27$ and $a^2c=23$. Put $c=\tfrac{23}{a^2}$ into the first: $a^3-27a+46=0$, which is $(a-2)(a^2+2a-23)=0$.
- $a=2$ gives $c=\tfrac{23}4$ and the sum $\tfrac{39}4=9.75$.
- $a=2\sqrt6-1\approx3.90$ gives $c\approx1.51$ and the sum about $9.31$.

The edges stay between fixed bounds: $ab\lt27$ gives $c=\tfrac{23}{ab}>\tfrac{23}{27}$, and the same holds for $a$ and $b$. So each edge is less than $27\cdot\tfrac{27}{23}$. So a largest sum exists, and it is $\tfrac{39}4$. Then $4r^2=\tfrac{1521}{16}-54=\tfrac{657}{16}$, so $r^2=\tfrac{657}{64}$ and $p+q=721$.`,
    },
    "p-leh17": {
      kind: "practice",
      slug: "2017-lehigh-math-contest-38",
      answer: "sqrt(5)",
      solution: String.raw`Both are of degree two, so the value is $\lambda$. The equations are $2x+4y=2\lambda x$ and $4x-2y=2\lambda y$, that is,
$$2y=(\lambda-1)x,\qquad2x=(\lambda+1)y.$$
Neither variable can be $0$, since then both would be. Multiply the equations: $4=\lambda^2-1$. So $\lambda=\pm\sqrt5$. The circle is closed, so the largest value exists, and it is $\sqrt5$.`,
    },
    "p-bmt13": {
      kind: "practice",
      slug: "2013-bmt-analysis-2",
      answer: "2^(1/4)",
      solution: String.raw`Maximize $x^2+y^2$ with $x^4+y^4=1$. The equations are $2x=4\lambda x^3$ and $2y=4\lambda y^3$. If $x$ and $y$ are not $0$, then $x^2=y^2=\tfrac1{2\lambda}$, so $2x^4=1$ and $x^2+y^2=\tfrac2{\sqrt2}=\sqrt2$. If one of them is $0$, the sum is $1$. So the largest square of a distance is $\sqrt2$, and the distance is $\sqrt[4]2$.`,
    },
    "p-leh26": {
      kind: "practice",
      slug: "2026-lehigh-math-contest-19",
      answer: "11*(27/4)^(1/11)",
      solution: String.raw`With $xyz=1$ the equations are $3x^2=\lambda yz$, $8y=\lambda xz$ and $9=\lambda xy$. Multiply them by $x$, $y$ and $z$:
$$3x^3=8y^2=9z=\lambda.$$
So $x^3+4y^2+9z=\lambda\left(\tfrac13+\tfrac12+1\right)=\tfrac{11}6\lambda$. For $\lambda$ use $x^6y^6z^6=1$:
$$\left(\tfrac\lambda3\right)^2\left(\tfrac\lambda8\right)^3\left(\tfrac\lambda9\right)^6=1,\qquad\lambda^{11}=3^2\cdot2^9\cdot3^{12}=2^9\cdot3^{14}.$$
The value is $11\cdot\tfrac\lambda6$, and $\left(\tfrac\lambda6\right)^{11}=\tfrac{2^9\cdot3^{14}}{2^{11}\cdot3^{11}}=\tfrac{27}4$. So it is $11\left(\tfrac{27}4\right)^{1/11}$.

It is the smallest value. If one variable grows without end, so does the expression. If one goes to $0$, another one must grow without end, because the product stays $1$. So a smallest value exists, and this is the only candidate.`,
    },
    "p-sphere": {
      kind: "practice",
      problem: String.raw`Find the largest value of $xyz$ for positive numbers with $x^2+2y^2+3z^2=18$.`,
      answer: "6",
      solution: String.raw`Multiply the equations $yz=2\lambda x$, $xz=4\lambda y$ and $xy=6\lambda z$ by $x$, $y$ and $z$. Then $2x^2=4y^2=6z^2$, so $x^2=2y^2=3z^2$, and each of these is $6$. So $x^2y^2z^2=6\cdot3\cdot2=36$, and $xyz=6$. At the edge a variable is $0$ and the product is $0$.`,
    },
    "p-twocond": {
      kind: "practice",
      problem: String.raw`Real numbers $x$, $y$, $z$ have $x+y+z=6$ and $x^2+y^2+z^2=18$. Find the largest possible value of $xyz$.`,
      answer: "4",
      hints: [String.raw`What do you get when you subtract two of the three equations?`],
      solution: String.raw`The equations are $yz=\lambda+2\mu x$, $xz=\lambda+2\mu y$ and $xy=\lambda+2\mu z$. Subtract the second from the first: $(y-x)(z+2\mu)=0$. As in {{ref:ex-aime24}}, three different numbers would all have to be $-2\mu$. So two are equal, say $x=y$. Then $z=6-2x$ and
$$2x^2+(6-2x)^2=18,\qquad6x^2-24x+18=0,$$
so $x=1$ or $x=3$.
This gives $(1,1,4)$ with the product $4$ and $(3,3,0)$ with the product $0$. The points form a circle, so a largest value exists, and it is $4$.`,
    },
    "ex-aime92": {
      kind: "example",
      slug: "1992-aime-13",
      title: String.raw`The square of the common factor`,
      solution: String.raw`Let $BC=40x$ and $AC=41x$. Heron's formula with the sides $9$, $40x$, $41x$ gives for the area $K$
$$\begin{aligned}16K^2&=(81x+9)(81x-9)(9+x)(9-x)\\&=81(81x^2-1)(81-x^2).\end{aligned}$$
Only $u=x^2$ occurs. Let $p(u)=(81u-1)(81-u)$. Then
$$p'(u)=81(81-u)-(81u-1)=6562-162u,$$
which is $0$ for $u=\tfrac{3281}{81}$. This is a parabola that opens downward, so it is the highest point. There
$$81u-1=3280,\qquad81-u=\tfrac{3280}{81}.$$
So $16K^2=81\cdot\tfrac{3280^2}{81}$ and $K=\tfrac{3280}4=820$.`,
    },
    "ex-aime16": {
      kind: "example",
      slug: "2016-aime-i-9",
      title: String.raw`A triangle that turns in its rectangle`,
      solution: String.raw`The triangle has a fixed size and turns around $A$. So use the angle $\theta$ between $AB$ and the side $AQ$. Since $A$ is acute (it lies inside the right angle of the rectangle), $AC$ makes the angle $\theta+A$ with $AQ$. Then $AQ=40\cos\theta$ and $AS=31\sin(\theta+A)$. The area is
$$K(\theta)=1240\cos\theta\sin(\theta+A).$$
By the product rule and the addition formula,
$$\begin{aligned}K'(\theta)&=1240\bigl(-\sin\theta\sin(\theta+A)+\cos\theta\cos(\theta+A)\bigr)\\&=1240\cos(2\theta+A).\end{aligned}$$
This is positive until $2\theta+A=90^\circ$ and negative after it. There $\theta+A=90^\circ-\theta$, so the area is $1240\cos^2\theta=620(1+\cos2\theta)$, and $\cos2\theta=\cos(90^\circ-A)=\sin A=\tfrac15$. The area is $620\cdot\tfrac65=744$.

(The derivative is taken in radians. Writing the angles in degrees afterwards changes nothing.)`,
    },
    "ex-amc11": {
      kind: "example",
      slug: "2011-amc-12a-25",
      title: String.raw`The moving points stay on one circle`,
      solution: String.raw`__What moves.__ The angle $B$ decides the triangle. Since $A=60^\circ$, the angles $BOC=2A$, $BIC=90^\circ+\tfrac A2$ and $BHC=180^\circ-A$ are all $120^\circ$. So $O$, $I$ and $H$ lie on one circle through $B$ and $C$. This circle does not change.

__The area.__ From $B$, the rays to $O$, $I$ and $H$ make with $BC$ the angles $30^\circ$, $\tfrac B2$ and $B-30^\circ$. (The last one is $90^\circ-C$ with $C=120^\circ-B$.) For $B\ge60^\circ$ they come in this order. So the arcs $CO$, $OI$, $IH$ and $HB$ have twice the differences as central angles:
$$60^\circ,\quad B-60^\circ,\quad B-60^\circ,\quad180^\circ-2B.$$
The area of the pentagon is half the square of the radius times the sum of the sines of its central angles. The side $BC$ and the arc $CO$ give fixed terms. So we need the largest value of
$$f(B)=2\sin(B-60^\circ)+\sin(180^\circ-2B)$$
for $60^\circ\le B\le90^\circ$.

__The derivative.__ Since $\sin(180^\circ-2B)=\sin2B$,
$$f'(B)=2\cos(B-60^\circ)+2\cos2B.$$
It is $0$ when $2B=180^\circ-(B-60^\circ)$, so $B=80^\circ$. Both cosines fall as $B$ grows, so $f'$ is positive before and negative after. The answer is (D).`,
    },
    "c-what": {
      kind: "checkpoint",
      q: String.raw`A ladder of length $5$ leans against a wall. You want to place it so that the triangle under it has the largest area. Which function is the easiest to work with?`,
      choices: [String.raw`$\tfrac12x\sqrt{25-x^2}$ for the distance $x$ from the wall`, String.raw`$\tfrac{25}2\sin\theta\cos\theta$ for the angle $\theta$ with the floor`, String.raw`$\tfrac12xy$ with $x+y=5$`, String.raw`$\tfrac12x(5-x)$`],
      answer: "B",
      solution: String.raw`The ladder has a fixed length and turns, so an angle is natural. And $\tfrac{25}2\sin\theta\cos\theta=\tfrac{25}4\sin2\theta$ needs no derivative at all. It is largest at $45^\circ$. Choice (A) is right too, but longer. Choices (C) and (D) use a wrong condition: $x^2+y^2=25$, not $x+y=5$.`,
    },
    "p-col09": {
      kind: "practice",
      slug: "2009-columbus-state-tournament-39",
      answer: "A",
      prompt: String.raw`Enter the letter of your choice.`,
      solution: String.raw`Let $t=\tan y\ge0$. Then $\tan x=3t$ and
$$\tan(x-y)=\frac{3t-t}{1+3t^2}=\frac{2t}{1+3t^2}.$$
The tangent rises with the angle, so make this fraction as large as possible. At a turning point its value is $\tfrac2{6t}=\tfrac1{3t}$. So $6t^2=1+3t^2$, $t=\tfrac1{\sqrt3}$, and the value is $\tfrac1{\sqrt3}$. For $t=0$ and for large $t$ the fraction is near $0$. So the largest angle is $\tfrac\pi6$, choice (A).`,
    },
    "p-trap": {
      kind: "practice",
      problem: String.raw`A trapezoid is inscribed in a semicircle of radius $1$, with the diameter as its longer base. Find its largest area.`,
      answer: "3sqrt(3)/4",
      solution: String.raw`Let the radius to an upper vertex make the angle $\theta$ with the diameter. The upper base is $2\cos\theta$ and the height is $\sin\theta$. So the area is $K=(1+\cos\theta)\sin\theta$ for $0\lt\theta\lt\tfrac\pi2$, and
$$\begin{aligned}K'&=-\sin^2\theta+\cos\theta+\cos^2\theta\\&=2\cos^2\theta+\cos\theta-1\\&=(2\cos\theta-1)(\cos\theta+1).\end{aligned}$$
It is $0$ at $\theta=60^\circ$, and changes from positive to negative there. The area is $\tfrac32\cdot\tfrac{\sqrt3}2=\tfrac{3\sqrt3}4$. The trapezoid is half of a regular hexagon.`,
    },
    "p-cone2": {
      kind: "practice",
      problem: String.raw`A right circular cone is inscribed in a sphere of radius $3$. Its largest possible volume is $k\pi$. Find $k$.`,
      answer: "32/3",
      solution: String.raw`Let the height be $h=3+d$, where $d$ is the distance from the center to the base. The base has the squared radius $9-d^2=(3-d)(3+d)$. So the volume is $\tfrac\pi3(3-d)(3+d)^2$. In terms of $h$ it is $\tfrac\pi3h^2(6-h)$, and the derivative of $6h^2-h^3$ is $3h(4-h)$. So $h=4$, and the volume is $\tfrac\pi3\cdot16\cdot2=\tfrac{32}3\pi$.`,
    },
    "p-angleview": {
      kind: "practice",
      problem: String.raw`A picture on a wall has its lower edge $4$ feet and its upper edge $9$ feet above your eye level. How far from the wall, in feet, should you stand so that the picture takes up the largest angle in your view?`,
      answer: "6",
      solution: String.raw`At the distance $x$ the angle $\varphi$ is the difference of two angles with the tangents $\tfrac9x$ and $\tfrac4x$. So
$$\tan\varphi=\frac{\frac9x-\frac4x}{1+\frac{36}{x^2}}=\frac{5x}{x^2+36}=\frac5{x+\frac{36}x}.$$
The derivative of $x+\tfrac{36}x$ is $1-\tfrac{36}{x^2}$, so the denominator is smallest at $x=6$.`,
    },
    "p-aime09": {
      kind: "practice",
      slug: "2009-aime-ii-15",
      answer: "14",
      hints: [String.raw`Where do $CA$ and $CB$ divide the diameter, in terms of the ratio $CM:CN$?`],
      solution: String.raw`Let $r=\tfrac{CM}{CN}$. This is the one number that describes the position of $C$.

Let $CA$ meet $MN$ at $V$. The point $A$ is the midpoint of the arc $MN$, so $CA$ bisects the angle $MCN$, and $MV:VN=r:1$. So $MV=\tfrac r{r+1}$.

Let $CB$ meet $MN$ at $W$. Triangle $MBN$ has a right angle at $B$, so $NB=\tfrac45$. The triangles $MCW$ and $NCW$ have the same height from $C$, so $MW:WN$ is the ratio of their areas, $CM\sin\angle MCB:CN\sin\angle NCB$. The inscribed angles $MCB$ and $NCB$ stand over the chords $MB=\tfrac35$ and $NB=\tfrac45$ of a circle with diameter $1$, so their sines are $\tfrac35$ and $\tfrac45$. So $MW:WN=3r:4$ and $MW=\tfrac{3r}{3r+4}$.

The segment has the length
$$d=\frac r{r+1}-\frac{3r}{3r+4}=\frac r{(r+1)(3r+4)}=\frac1{3r+7+\frac4r}.$$
The derivative of $3r+\tfrac4r$ is $3-\tfrac4{r^2}$, so the denominator is smallest at $r=\tfrac2{\sqrt3}$, where it is $7+4\sqrt3$. So $d=\tfrac1{7+4\sqrt3}=7-4\sqrt3$, and $r+s+t=7+4+3=14$.`,
    },
    "ex-split": {
      kind: "example",
      title: String.raw`How to split a term`,
      problem: String.raw`Find the smallest value of $x^2+\dfrac{16}x$ for $x>0$, and prove it with AM-GM.`,
      solution: String.raw`The derivative $2x-\tfrac{16}{x^2}$ is $0$ at $x=2$, where the value is $4+8=12$.

Now AM-GM. Used on the two terms, it gives $2\sqrt{16x}$, which still contains $x$. We must split the terms so that the product is constant and all parts are __equal at $x=2$__. There $x^2=4$ and $\tfrac{16}x=8=4+4$. So split the second term into two halves:
$$x^2+\frac8x+\frac8x\ge3\sqrt[3]{x^2\cdot\frac8x\cdot\frac8x}=3\sqrt[3]{64}=12.$$
This is a complete proof in one line. The derivative told us the split.`,
    },
    "ex-bmt26": {
      kind: "example",
      slug: "2026-bmt-algebra-8",
      title: String.raw`Weights for Cauchy-Schwarz`,
      solution: String.raw`Let $p=a+2b$, $q=2b+3c$ and $r=3c+4a$. The condition must become a condition on $p$, $q$, $r$. Look for a combination that is a multiple of $a+b+c$: $2p+q+r=6a+6b+6c=6$.

__Calculus.__ Maximize $\sqrt p+\sqrt q+\sqrt r$ with $2p+q+r=6$. The equations of Lagrange are
$$\frac1{2\sqrt p}=2\lambda,\quad\frac1{2\sqrt q}=\lambda,\quad\frac1{2\sqrt r}=\lambda.$$
So $\sqrt q=\sqrt r=2\sqrt p$. This gives $10p=6$, and the value $5\sqrt p=\sqrt{15}$.

__Inequality.__ At the best point $2p$, $q$ and $r$ are in the ratio $2:4:4$, so the terms $\tfrac12\cdot2p$, $q$, $r$ have square roots in the ratio that Cauchy-Schwarz needs:
$$\left(\sqrt p+\sqrt q+\sqrt r\right)^2\le\left(\tfrac12+1+1\right)(2p+q+r)=\tfrac52\cdot6=15.$$

Equality needs $a,b,c>0$ with $p=\tfrac35$ and $q=r=\tfrac{12}5$. Solving gives $a=\tfrac3{25}$, $b=\tfrac6{25}$ and $c=\tfrac{16}{25}$. So the largest value is $\sqrt{15}$.`,
    },
    "c-tool": {
      kind: "checkpoint",
      q: String.raw`You want the smallest value of $x+\dfrac4{x+1}$ for $x\ge3$. Which way works?`,
      choices: [String.raw`AM-GM on $(x+1)+\tfrac4{x+1}$, which gives $4-1=3$`, String.raw`The derivative: the function rises for $x\ge1$, so the smallest value is $4$, at $x=3$`, String.raw`Both, and both give $3$`, String.raw`Neither, because there is no smallest value`],
      answer: "B",
      solution: String.raw`AM-GM gives the bound $3$, but equality needs $x+1=2$, which is not allowed. The derivative $1-\tfrac4{(x+1)^2}$ is positive for $x\ge3$. So the smallest value is at the end: $3+1=4$. When the variable is restricted, always check that the case of equality is allowed.`,
    },
    "ex-mmaths26": {
      kind: "example",
      slug: "2026-mmaths-individual-8",
      title: String.raw`Four factors in the right pairs`,
      solution: String.raw`The expression is $\sqrt{(x-1)(x+3)}+\sqrt{(6-x)(8-x)}$. Setting the derivative equal to $0$ would give an equation with two square roots. But the factors pair up: $(x-1)+(6-x)=5$ and $(x+3)+(8-x)=11$ are constant. So use Cauchy-Schwarz:
$$\left(\sqrt{(x-1)(x+3)}+\sqrt{(6-x)(8-x)}\right)^2\le5\cdot11=55.$$
Equality needs $\tfrac{x-1}{6-x}=\tfrac{x+3}{8-x}$. This gives $x^2-9x+8=x^2-3x-18$, so $x=\tfrac{13}3$, which is allowed. So $m^2+n=55+\tfrac{13}3=\tfrac{178}3$ and $p+q=181$.`,
    },
    "p-ahsme93": {
      kind: "practice",
      slug: "1993-ahsme-26",
      answer: "C",
      prompt: String.raw`Enter the letter of your choice.`,
      solution: String.raw`The roots need $0\le x\le8$ and $(x-6)(8-x)\ge0$, so $6\le x\le8$. The derivative is ugly. But the factor $\sqrt{8-x}$ comes out:
$$f(x)=\sqrt{8-x}\left(\sqrt x-\sqrt{x-6}\right)=\sqrt{8-x}\cdot\frac6{\sqrt x+\sqrt{x-6}}.$$
Both factors fall as $x$ grows. So the largest value is at the left end: $f(6)=\sqrt{12}=2\sqrt3$, choice (C).`,
    },
    "p-amgm3": {
      kind: "practice",
      problem: String.raw`Find the smallest value of $x^3+\dfrac{48}x$ for $x>0$.`,
      answer: "32",
      solution: String.raw`The derivative $3x^2-\tfrac{48}{x^2}$ is $0$ at $x^4=16$, so $x=2$. The value is $8+24=32$. Since $24=3\cdot8$, AM-GM on $x^3+\tfrac{16}x+\tfrac{16}x+\tfrac{16}x$ proves it: the sum is at least $4\sqrt[4]{16^3}=32$.`,
    },
    "p-cs3": {
      kind: "practice",
      problem: String.raw`Find the largest value of $3\sqrt x+4\sqrt{y}$ for nonnegative $x$ and $y$ with $x+2y=17$.`,
      answer: "17",
      solution: String.raw`Cauchy-Schwarz: $3\sqrt x+\tfrac4{\sqrt2}\sqrt{2y}\le\sqrt{(9+8)(x+2y)}=\sqrt{17\cdot17}=17$. Equality needs $\tfrac{\sqrt x}3=\tfrac{\sqrt{2y}}{2\sqrt2}$, so $x=9$ and $2y=8$, which satisfies the condition.

The derivative gives the same point: $\tfrac3{2\sqrt x}=\lambda$ and $\tfrac4{2\sqrt y}=2\lambda$, so $\sqrt x:\sqrt y=3:2$.`,
    },
    "p-hmmt17": {
      kind: "practice",
      slug: "2017-hmmt-november-general-9",
      answer: "sqrt(109)",
      hints: [String.raw`Compare $58-42x$ with the law of cosines.`],
      solution: String.raw`Let $x=\cos\theta$ with $0\le\theta\le\pi$, so $\sqrt{1-x^2}=\sin\theta$. Then
$$58-42x=3^2+7^2-2\cdot3\cdot7\cos\theta.$$
This is $AB^2$ for a triangle with $OA=3$, $OB=7$ and the angle $\theta$ at $O$. And
$$149-140\sin\theta=10^2+7^2-2\cdot10\cdot7\cos(90^\circ-\theta)$$
is $BC^2$ for $OC=10$, where $OC$ is perpendicular to $OA$. So we want the smallest value of $AB+BC$ for a point $B$ on the circle of radius $7$ around $O$. It is at least $AC=\sqrt{3^2+10^2}=\sqrt{109}$. The segment $AC$ starts inside the circle and ends outside, so it does cross the circle. The smallest value is $\sqrt{109}$.

The derivative would lead to an equation with two square roots and a root inside a root.`,
    },
    "p-prove": {
      kind: "practice",
      problem: String.raw`Prove that $2x^5-2x^3+1>0$ for all $x\ge0$.`,
      proof: true,
      solution: String.raw`Let $f(x)=2x^5-2x^3+1$. The derivative is $10x^4-6x^2=2x^2(5x^2-3)$. For $x\ge0$ the function falls until $x^2=\tfrac35$ and then rises. So its smallest value is
$$1-2x^3(1-x^2)=1-2\cdot\tfrac35\sqrt{\tfrac35}\cdot\tfrac25=1-\tfrac{12}{25}\sqrt{\tfrac35}.$$
This is more than $1-\tfrac{12}{25}>0$.`,
    },
    "r-range": {
      kind: "practice",
      problem: String.raw`Find the largest value of $x^3-12x+1$ for $-3\le x\le3$.`,
      answer: "17",
      solution: String.raw`The derivative $3x^2-12$ is $0$ at $x=\pm2$. The candidates $-3$, $-2$, $2$, $3$ have the heights $10$, $17$, $-15$ and $-8$.`,
    },
    "r-prod": {
      kind: "practice",
      problem: String.raw`Positive numbers $x$ and $y$ have the sum $12$. Find the largest value of $x^2y$.`,
      answer: "256",
      solution: String.raw`$f(x)=12x^2-x^3$ has the derivative $3x(8-x)$. So $x=8$, $y=4$, and the value is $256$.`,
    },
    "r-frac": {
      kind: "practice",
      problem: String.raw`Find the smallest value of $\dfrac{x^2+15}{x+1}$ for $x>-1$.`,
      answer: "6",
      solution: String.raw`At the turning point the value is $2x$. So $x^2+15=2x^2+2x$, $x^2+2x-15=0$ and $x=3$. The value is $6$.`,
    },
    "r-end": {
      kind: "practice",
      problem: String.raw`Find the smallest value of $x+\dfrac9x$ for $4\le x\le9$.`,
      answer: "25/4",
      solution: String.raw`The derivative $1-\tfrac9{x^2}$ is positive for $x>3$, so the function rises on the whole interval. The smallest value is at the left end: $4+\tfrac94=\tfrac{25}4$.`,
    },
    "r-dist": {
      kind: "practice",
      problem: String.raw`Find the shortest distance from the point $(0,5)$ to the curve $y=\dfrac{x^2}2$.`,
      answer: "3",
      solution: String.raw`With $u=x^2\ge0$ the squared distance is $u+\left(\tfrac u2-5\right)^2=\tfrac{u^2}4-4u+25$. The derivative $\tfrac u2-4$ is $0$ at $u=8$. The squared distance is $16-32+25=9$.`,
    },
    "r-high": {
      kind: "practice",
      problem: String.raw`Find the largest $y$ for which there is a point $(x,y)$ on the curve $x^2-xy+y^2=12$.`,
      answer: "4",
      solution: String.raw`At the highest point $y'=0$, so $2x-y=0$. Then $x^2-2x^2+4x^2=12$, $x=2$ and $y=4$.`,
    },
    "r-ecx": {
      kind: "practice",
      problem: String.raw`Find the largest number $c$ with $e^x\ge cx$ for all $x>0$.`,
      answer: "e",
      solution: String.raw`$c$ must be at most the smallest value of $\tfrac{e^x}x$. At the turning point the value is $\tfrac{e^x}1$, so $\tfrac{e^x}x=e^x$ and $x=1$. The value is $e$. Near $0$ and for large $x$ the fraction is as large as you want.`,
    },
    "r-lag": {
      kind: "practice",
      problem: String.raw`Positive numbers satisfy $x+2y+3z=18$. Find the largest value of $xyz$.`,
      answer: "36",
      solution: String.raw`The equations $yz=\lambda$, $xz=2\lambda$, $xy=3\lambda$, multiplied by $x$, $y$, $z$, give $x=2y=3z$. Each is $6$, so $x=6$, $y=3$, $z=2$ and the product is $36$. At the edge the product is $0$.`,
    },
    "r-cyl": {
      kind: "practice",
      problem: String.raw`A cylinder is inscribed in a sphere of radius $\sqrt3$. Its largest possible volume is $k\pi$. Find $k$.`,
      answer: "4",
      solution: String.raw`With the height $h$ the squared radius of the base is $3-\tfrac{h^2}4$. So $k=h\left(3-\tfrac{h^2}4\right)$, and the derivative $3-\tfrac34h^2$ is $0$ at $h=2$. Then $k=2\cdot2=4$.`,
    },
    "r-roots": {
      kind: "practice",
      problem: String.raw`Find the smallest value of $\sqrt{x^2+4}+\sqrt{(12-x)^2+9}$.`,
      answer: "13",
      solution: String.raw`The derivative is $\sin\alpha-\sin\beta$ for the angles of two right triangles with the legs $x$, $2$ and $12-x$, $3$. They must be equal, so $\tfrac x2=\tfrac{12-x}3$ and $x=\tfrac{24}5$. The sum is the length of a straight path: $\sqrt{12^2+(2+3)^2}=13$.`,
    },
    "r-sym": {
      kind: "practice",
      problem: String.raw`Real numbers satisfy $x+y+z=5$ and $xy+yz+zx=7$. Find the largest possible value of $z$.`,
      answer: "3",
      solution: String.raw`At an extreme value of $z$ with two conditions the equations in $x$ and $y$ are $0=\lambda+\mu(y+z)$ and $0=\lambda+\mu(x+z)$. So $\mu(y-x)=0$. If $\mu=0$, then $\lambda=0$, and the equation for $z$ would be $1=0$. So $x=y$. Then $2x+z=5$ and $x^2+2xz=7$ give $3x^2-10x+7=0$, so $x=1$ or $x=\tfrac73$. The values of $z$ are $3$ and $\tfrac13$.`,
    },
    "r-proof": {
      kind: "practice",
      problem: String.raw`Prove that $x^4+3\ge4x$ for all real $x$, and find when equality holds.`,
      proof: true,
      solution: String.raw`Let $f(x)=x^4-4x+3$. The derivative $4x^3-4$ is negative for $x\lt1$ and positive for $x>1$. So $f$ falls until $x=1$ and then rises, and $f(x)\ge f(1)=0$. Equality holds only for $x=1$.`,
    },
    "ch-pumac14": {
      kind: "practice",
      slug: "2014-pumac-division-a-algebra-7",
      answer: "35",
      solution: String.raw`The equations of Lagrange are
$$2=3\lambda x^2,\qquad1=6\lambda y^2,\qquad3=18\lambda z^2.$$
So $x^2=\tfrac2{3\lambda}$ and $y^2=z^2=\tfrac1{6\lambda}$, and $x:y:z=2:1:1$. Write $x=2t$, $y=z=t$. The condition is $8t^3+2t^3+6t^3=16t^3=1$, and $k=4t+t+3t=8t$. So $k^3=512\cdot\tfrac1{16}=32$.

At the edge one variable is $0$. Then the same calculation with two variables gives less. For example, $x=0$ gives $y=z$, $8y^3=1$ and the value $2$, and $k=\sqrt[3]{32}\approx3.17$. For $y=0$ we get $x:z=2:1$, $14z^3=1$ and the value $7z\approx2.90$. For $z=0$ we get $x:y=2:1$, $10y^3=1$ and $5y\approx2.32$. One variable alone gives at most $2$.

$k=\sqrt[3]{32}$ and $k^2$ are not integers, and $k^3=32$. So $n=3$ and $k^n+n=35$.`,
    },
    "ch-smt12": {
      kind: "practice",
      slug: "2012-smt-algebra-9",
      answer: "1/4",
      solution: String.raw`From the two conditions $(x+y+z)^2=7+2\cdot4=15$. Changing all signs keeps $xy$, so let $x+y+z=\sqrt{15}$. We have three variables and two conditions, so one free variable is left. Use $z$:
$$\begin{aligned}xy&=4-z(x+y)=4-z\left(\sqrt{15}-z\right)\\&=z^2-\sqrt{15}\,z+4.\end{aligned}$$
The derivative $2z-\sqrt{15}$ is $0$ at $z=\tfrac{\sqrt{15}}2$, and the value is $4-\tfrac{15}4=\tfrac14$.

Are there real $x$ and $y$? They need $x+y=\tfrac{\sqrt{15}}2$ and $xy=\tfrac14$. Since $(x+y)^2=\tfrac{15}4\ge4\cdot\tfrac14$, they exist. The smallest value is $\tfrac14$.`,
    },
    "ch-poly4": {
      kind: "practice",
      problem: String.raw`Nonnegative numbers satisfy $a+b+c=3$. Find the largest value of $a^2b+b^2c+c^2a$.`,
      answer: "4",
      solution: String.raw`First look inside. The equations are
$$2ab+c^2=2bc+a^2=2ca+b^2=\lambda.$$
Add them: $(a+b+c)^2=3\lambda$, so $\lambda=3$. Multiply them by $a$, $b$, $c$ and add: $3(a^2b+b^2c+c^2a)=\lambda(a+b+c)=9$. So at every candidate inside, the value is $3$.

Now the edge, where one variable is $0$. The expression does not change when we move the letters around in a circle, so let $c=0$. Then the value is $a^2b$ with $a+b=3$. The derivative of $a^2(3-a)$ is $3a(2-a)$, so $a=2$, $b=1$ and the value is $4$.

The region is closed and bounded, so a largest value exists, and it is $4$, at the edge.`,
    },
    "ch-bmt13": {
      kind: "practice",
      slug: "2013-bmt-analysis-7",
      answer: "cbrt(29-4sqrt(7))/3",
      hints: [String.raw`What is $y'$ at the lowest point of the curve?`],
      solution: String.raw`Take $y$ as a function of $x$. At the smallest $y$ we have $y'=0$. The derivative of the condition is
$$3x^2-y-xy'=3y^2y',$$
so $y=3x^2$. Put this into the condition and let $u=x^3$:
$$u-3u+1=27u^2,\qquad27u^2+2u-1=0,$$
so $u=\tfrac{2\sqrt7-1}{27}$.
Then $y^3=27u^2=1-2u=\tfrac{29-4\sqrt7}{27}$, so $y=\tfrac13\sqrt[3]{29-4\sqrt7}\approx0.88$.

Why is this the smallest? For $x$ near $0$ the condition gives $y$ near $1$. For large $x$ we have $y^3+xy=x^3+1$, so $y$ is large. For every $x>0$ the left side $y^3+xy$ rises with $y$, so there is exactly one $y$. So $y$ is a function of $x$ without gaps, and since $0.88\lt1$, its smallest value is at the only candidate.`,
    },
    "ch-pumac13": {
      kind: "practice",
      slug: "2013-pumac-division-b-geometry-7",
      answer: "-20",
      hints: [String.raw`What does $BC=DA$ say about the line through the midpoints of $AB$ and $CD$?`],
      solution: String.raw`__The figure.__ Put the origin at the midpoint of $AB$. Let $A=\mathbf a$ and $B=-\mathbf a$ with $|\mathbf a|=3$. Let $\mathbf n$ be the midpoint of $CD$, $C=\mathbf n+\mathbf c$ and $D=\mathbf n-\mathbf c$ with $|\mathbf c|=4$. Then
$$\begin{aligned}BC&=|\mathbf n+(\mathbf a+\mathbf c)|=5,\\DA&=|\mathbf n-(\mathbf a+\mathbf c)|=5.\end{aligned}$$
The two lengths are equal, so $\mathbf n\cdot(\mathbf a+\mathbf c)=0$ and $|\mathbf n|^2+|\mathbf a+\mathbf c|^2=25$.

__One variable.__ Let $\theta$ be the angle between $\mathbf a$ and $-\mathbf c$. Then $|\mathbf a+\mathbf c|^2=9+16-24\cos\theta$, so $|\mathbf n|^2=24\cos\theta$. The volume is at most
$$V=\tfrac16\cdot AB\cdot CD\cdot\sin\theta\cdot|\mathbf n|=8\sin\theta\sqrt{24\cos\theta},$$
with equality when $\mathbf n$ is perpendicular to both $\mathbf a$ and $\mathbf c$. This is possible, since it satisfies the first condition.

__The derivative.__ Take $V^2=64\cdot24\cdot(1-c^2)c$ with $c=\cos\theta$. The derivative of $c-c^3$ is $0$ at $c=\tfrac1{\sqrt3}$, and the value there is $\tfrac2{3\sqrt3}$. So
$$V^2=1536\cdot\frac2{3\sqrt3}=\frac{1024}{\sqrt3},\qquad V^4=\frac{2^{20}}3=2^{20}\cdot3^{-1}.$$
So $mn=-20$.`,
    },
  },
  review: { title: "Review Problems", items: ["r-range", "r-prod", "r-frac", "r-end", "r-dist", "r-high", "r-ecx", "r-lag", "r-cyl", "r-roots", "r-sym", "r-proof"] },
  challenge: { title: "Challenge Problems", items: ["ch-pumac14", "ch-smt12", "ch-poly4", "ch-bmt13", "ch-pumac13"] },
  marks: { hard: ["p-twocond", "p-aime09", "p-hmmt17", "ch-bmt13"], veryHard: ["ch-pumac13"] },
};
