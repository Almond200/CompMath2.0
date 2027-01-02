// Calculus, Chapter K1.1: The Derivative of a Polynomial (calculus/K1.1). Written to curriculum/AUTHORING-STANDARD.md from
// curriculum/packets/K1.1.md. Markup as in geometry-2/g2.02.js. Every number is checked by
// tools/curriculum/verify/k1_01.py; figures by figures/k1_01.py.
window.MATH_CURRICULUM = window.MATH_CURRICULUM || {};
window.MATH_CURRICULUM["calculus/K1.1"] = {
  title: "The Derivative of a Polynomial",
  opening: { body: String.raw`Here is a curve you know, $y=x^3$, and a point on it, $(2,8)$. How steep is the curve there?

A line has one slope, and you can read it off from any two of its points. A curve bends, so two points give a slope that depends on which two you take. Take $(2,8)$ and a point a little further along, where $x=2+h$:
$$(2+h)^3=8+12h+6h^2+h^3.$$
Let $h=0.01$. The height is $8+0.12+0.0006+0.000001$. Nearly all of the change comes from the term $12h$. The next term is two hundred times smaller, and the last one is smaller still. So close to $x=2$ the curve behaves like the line that rises $12$ for every $1$ to the right.

{{fig:zoom}}

{{ref:fig:zoom}} shows that line. Nothing else in the picture touches the curve so closely at $(2,8)$. The number $12$ was there from the start, as the coefficient of $h$.

{{item:c-open}}

That coefficient is the __derivative__, and this book is about what it can do in contest problems. You need no earlier calculus. Everything in this chapter comes from multiplying out brackets.

Sections K1.1.1 to K1.1.3 explain the derivative and give quick rules for finding it, so that you will rarely expand $P(a+h)$ again. The other three sections put it to work. Section K1.1.4 finds tangent lines. Section K1.1.5 finds the remainder when a polynomial is divided by $(x-a)^2$, without dividing. Section K1.1.6 takes the derivative twice and reads off a single coefficient of a polynomial rewritten in powers of $x-a$.

### What you need

- The binomial theorem (C1.4.2).
- Division of polynomials, and the factor and remainder theorems (A1.10.2).
- The equation of a line from a point and a slope (G1.8.2).
- The discriminant of a quadratic (A1.5.3) and Vieta's formulas for it (A1.5.4).` },
  sections: {
    "K1.1.1": { body: String.raw`Take any polynomial $P$ and any number $a$. If you replace $x$ by $a+h$ and multiply out, you get a polynomial in $h$:
$$P(a+h)=c_0+c_1h+c_2h^2+\cdots$$
Put $h=0$ and you see that $c_0=P(a)$. That is the height of the curve at $x=a$. The next coefficient, $c_1$, tells how fast the height starts to change as we leave $a$.

:::definition def-der | The derivative of a polynomial | derivative; $P'(a)$
The __derivative of $P$ at $a$__ is the coefficient of $h$ in $P(a+h)$. It is written $P'(a)$ and read "$P$ prime of $a$". So
$$P(a+h)=P(a)+P'(a)\,h+h^2R(h),$$
where $R$ is a polynomial in $h$.
:::

Let us find one. For $P(x)=x^2-3x+1$ and $a=2$,
$$P(2+h)=(2+h)^2-3(2+h)+1=-1+h+h^2.$$
So $P(2)=-1$ and $P'(2)=1$.

### Why this number is the slope

Compare the curve with the line through $(a,P(a))$ that has the slope $P'(a)$. At $x=a+h$ the line has the height $P(a)+P'(a)h$. So the gap between the curve and the line is $h^2$ times something. Here it is for $y=x^3$ at $a=2$.

| $h$ | curve $(2+h)^3$ | line $8+12h$ | gap |
|---|---|---|---|
| $0.1$ | $9.261$ | $9.2$ | $0.061$ |
| $0.01$ | $8.120601$ | $8.12$ | $0.000601$ |
| $0.001$ | $8.012006001$ | $8.012$ | $0.000006001$ |

Each time $h$ gets ten times smaller, the gap gets about a hundred times smaller. A line with any other slope does worse. If its slope is $12+d$, the gap contains the term $-dh$, which shrinks only as fast as $h$ itself.

There is a second way to see the same number. The __chord__ from the point at $a$ to the point at $a+h$ has the slope
$$\frac{P(a+h)-P(a)}h.$$
For $y=x^3$ at $2$ this is $\dfrac{12h+6h^2+h^3}h=12+6h+h^2$. The division by $h$ works out exactly, because $P(a)$ cancels and every other term contains $h$. Now let the second point slide towards the first. The chord's slope, $12+6h+h^2$, gets as close to $12$ as we like. After the cancelling we can simply put $h=0$.

{{item:ex-limit}}

### One formula for every point

There is no need to start again for each $a$. Keep $a$ as a letter.

{{item:ex-square}}

So the derivative gives a new function. It takes $x$ to the slope of the curve at $x$. We call it $P'$, and write $P'(x)=2x-3$. The same step for $x^3$ gives
$$(a+h)^3=a^3+3a^2h+3ah^2+h^3,$$
so the derivative of $x^3$ is $3x^2$.

{{item:c-mean}}

### Where there is no derivative

The graph of $y=|x|$ has a corner at $0$. For $h>0$ the chord from $0$ to $h$ has the slope $\tfrac hh=1$. For $h<0$ the slope is $\tfrac{-h}h=-1$. No single line follows the graph on both sides, so $|x|$ has no derivative at $0$. This never happens with a polynomial, because $P(a+h)$ always has a coefficient of $h$. It will matter when absolute values and square roots come in.

### Practice

{{item:p-first}}

{{item:p-read}}

{{item:p-cube}}

{{item:p-chord}}

{{item:p-utah19}}` },
    "K1.1.2": { body: String.raw`Nobody expands $P(a+h)$ for a polynomial of degree $100$. A few rules give the derivative at sight, and each of them is one line of algebra.

Start with a power. By the binomial theorem,
$$(x+h)^n=x^n+\binom n1x^{n-1}h+\binom n2x^{n-2}h^2+\cdots,$$
and the coefficient of $h$ is $nx^{n-1}$. Adding two polynomials adds their coefficients of $h$, and multiplying a polynomial by a constant multiplies that coefficient. This already covers every polynomial.

:::theorem thm-power | Powers, sums and multiples | power rule; derivative of $x^n$
For a positive whole number $n$ the derivative of $x^n$ is $nx^{n-1}$. A constant has the derivative $0$. If $c$ is a constant, then
$$(P+Q)'=P'+Q',\qquad(cP)'=cP'.$$
:::

So each term is handled alone: multiply by the exponent and lower the exponent by $1$. For example,
$$\begin{aligned}P(x)&=4x^5-3x^2+7x-2,\\P'(x)&=20x^4-6x+7.\end{aligned}$$
The constant $-2$ disappears, because moving a curve up or down does not change its slopes.

{{item:c-poly}}

### Products

What about a product $PQ$? Let us write both factors at $x+h$ and look only at the terms that matter:
$$\begin{aligned}&(P+P'h+\cdots)(Q+Q'h+\cdots)\\&\quad=PQ+(P'Q+PQ')h+\cdots.\end{aligned}$$
A term with a single $h$ arises in two ways. Either the $h$ comes from the first factor, or it comes from the second.

:::theorem thm-product | The product rule | product rule; derivative of a product
$$(PQ)'=P'Q+PQ'.$$
For several factors, add one term per factor. In each term one factor is replaced by its derivative:
$$(PQR)'=P'QR+PQ'R+PQR'.$$
:::

The argument for more factors is the same. When you multiply out, the single $h$ must come from exactly one of them.

{{item:c-prod}}

The product rule is most useful when a polynomial is given in factors and must stay that way.

{{item:ex-factors}}

### Powers of a polynomial

Use the product rule on $n$ equal factors. You get $n$ equal terms, and each of them is $P'P^{n-1}$.

:::corollary cor-chainpower | The derivative of a power | derivative of $P^n$
$$\bigl(P^n\bigr)'=nP^{n-1}P'.$$
In particular $(kx+b)^n$ has the derivative $nk(kx+b)^{n-1}$.
:::

So $(2x+1)^5$ has the derivative $10(2x+1)^4$. The extra factor $2$ is easy to forget. It is there because $2x+1$ grows twice as fast as $x$.

{{item:ex-hmmt02}}

### Practice

{{item:p-value}}

{{item:p-hmmt08a}}

{{item:p-prodval}}

{{item:p-hmmt10a}}

{{item:p-ratio}}

{{item:p-trinomial}}

{{item:p-square}}` },
    "K1.1.3": { body: String.raw`The function $\tfrac1x$ is not a polynomial, and $\tfrac1{a+h}$ is not a polynomial in $h$. So "the coefficient of $h$" has no meaning here. But the slope of a chord still does:
$$\frac1h\left(\frac1{a+h}-\frac1a\right)=\frac1h\cdot\frac{a-(a+h)}{a(a+h)}=\frac{-1}{a(a+h)}.$$
The $h$ cancels again. As $h$ gets smaller, this gets as close as we like to $-\tfrac1{a^2}$. So we use the chord as the meaning of the derivative from now on.

:::definition def-chord | The derivative from chords | derivative as the slope of a chord
If the slope $\dfrac{f(a+h)-f(a)}h$ gets as close as we like to one number when $h$ comes close enough to $0$, from both sides, that number is the derivative $f'(a)$.
:::

For a polynomial this is the same number as before, since the slope is $c_1+c_2h+\cdots$. For the fractions of this section, the $h$ can be cancelled, and then we put $h=0$. Chapter K1.5 looks at functions where cancelling is not enough.

So the derivative of $\tfrac1x$ is $-\tfrac1{x^2}$. It is negative everywhere, which fits the picture: both branches of $y=\tfrac1x$ go down from left to right.

### The quotient rule

Let $P$ and $Q$ be polynomials. To find the slope of $\dfrac PQ$ at $a$, subtract the two fractions first:
$$\frac{P(a+h)}{Q(a+h)}-\frac{P(a)}{Q(a)}=\frac{P(a+h)Q(a)-P(a)Q(a+h)}{Q(a+h)Q(a)}.$$
The top is a polynomial in $h$. Its constant term is $P(a)Q(a)-P(a)Q(a)=0$, and its coefficient of $h$ is $P'(a)Q(a)-P(a)Q'(a)$. Divide by $h$ and put $h=0$.

:::theorem thm-quotient | The quotient rule | quotient rule; derivative of a fraction
Where $Q$ is not $0$,
$$\left(\frac PQ\right)'=\frac{P'Q-PQ'}{Q^2}.$$
In particular $\left(\dfrac1Q\right)'=-\dfrac{Q'}{Q^2}$, and the derivative of $x^{-n}=\dfrac1{x^n}$ is $-nx^{-n-1}$.
:::

The last part says that the power rule also works for negative exponents. For $\tfrac1{x^2}=x^{-2}$ it gives $-2x^{-3}=-\tfrac2{x^3}$.

The order in the top matters. The derivative of the top comes first, with a plus sign. Swapping the two terms changes the sign of the answer.

{{item:ex-hyper}}

{{item:ex-level}}

### Practice

{{item:p-recip}}

{{item:p-quot}}

{{item:p-slope5}}

{{item:p-smt22}}

{{item:p-point}}` },
    "K1.1.4": { body: String.raw`We can now say exactly what it means for a line to touch a curve.

:::definition def-tangent | Tangent line | tangent line
The __tangent line__ to the curve $y=f(x)$ at $x=a$ is the line through $(a,f(a))$ with the slope $f'(a)$:
$$y=f(a)+f'(a)(x-a).$$
:::

You may have found tangent lines to a parabola before, by asking for a discriminant of $0$. Let us see why both methods give the same line. Subtract the line from the curve. For a polynomial, the definition of $P'(a)$ with $h=x-a$ says
$$P(x)-\bigl[P(a)+P'(a)(x-a)\bigr]=(x-a)^2\,Q(x).$$
So $x=a$ is a double root of the equation that finds the meeting points. For a parabola that equation is quadratic, and a double root means discriminant $0$.

:::theorem thm-tangent | Tangent means a double root | tangent line and double root
Let $P$ be a polynomial. A line through $(a,P(a))$ is the tangent line there exactly when $(x-a)^2$ divides $P(x)-(\text{line})$.
:::

__Proof.__ The tangent line has this property, as we have just seen. Another line through the point has the height $P(a)+m(x-a)$ with $m\ne P'(a)$. Subtracting it leaves $(P'(a)-m)(x-a)+(x-a)^2Q(x)$. This has the factor $x-a$ only once. $\square$

The derivative does this for curves of any degree, where a discriminant would be long or unknown.

{{item:ex-cubic}}

{{item:c-once}}

### From a point off the curve

Suppose the line must go through a point that is not on the curve. Then you do not know where it touches. Give that place a name, $t$, write the tangent there, and ask that it pass through the point.

{{item:ex-off}}

{{item:ex-amc14}}

### Practice

{{item:p-col04}}

{{item:p-utah18}}

{{item:p-yint}}

{{item:p-hmmt05}}

{{item:p-hmmt08b}}

{{item:p-from1}}` },
    "K1.1.5": { body: String.raw`The remainder theorem says that $P(x)$ leaves the remainder $P(a)$ on division by $x-a$. What about division by $(x-a)^2$? The remainder is now a line, of the form $px+q$. One value is not enough to find it.

But we have already done this division. Put $h=x-a$ into the definition of the derivative:
$$P(x)=P(a)+P'(a)(x-a)+(x-a)^2Q(x).$$
The last part is a multiple of $(x-a)^2$. The first two terms have degree at most $1$. So they are the remainder.

:::theorem thm-rem2 | The remainder on division by a square | remainder on division by $(x-a)^2$
On division by $(x-a)^2$ the polynomial $P(x)$ leaves the remainder
$$P(a)+P'(a)(x-a).$$
:::

In other words, the remainder is the tangent line at $a$.

{{item:ex-hundred}}

{{item:ex-col19}}

### Joining two remainders

A cubic divisor such as $(x-1)^2(x+1)$ has a repeated root and another root. The repeated root gives a value and a slope, and the other root gives a value. Those are three facts, and the remainder has three unknown coefficients.

{{item:ex-join}}

This always works, for as many points as you like.

:::theorem thm-hermite | Values and slopes | polynomial with given values and slopes
Let $a_1,\dots,a_k$ be different numbers. Choose any value and any slope at each of them. Then exactly one polynomial of degree less than $2k$ has these values and these slopes.
:::

__Proof.__ There is at most one. If $R$ and $S$ both fit, then $R-S$ has the value $0$ and the slope $0$ at each $a_i$. By {{ref:thm-rem2}} it is divisible by every $(x-a_i)^2$, so by their product, which has the degree $2k$. A nonzero polynomial of degree less than $2k$ cannot be, so $R=S$.

There is at least one. Build it point by point. Suppose $R$ fits at the points before $a$, and let $D(x)$ be the product of the squares $(x-a_i)^2$ for those points. Adding $(u+v(x-a))D(x)$ to $R$ changes no value and no slope at the earlier points. At $a$ it adds $uD(a)$ to the value and $vD(a)+uD'(a)$ to the slope. Since $D(a)\ne0$, first $u$ and then $v$ can be chosen so that both are right. $\square$

If some points have only a value and no slope, the same proof works with $x-a_i$ in place of its square. This is the Chinese remainder theorem for polynomials, [[polynomial-crt]], in the case that contests use most. Remainders for divisors without a common root can be prescribed freely, and together they determine the remainder for the product. Section A3.3.4 has the version without repeated roots.

{{item:c-facts}}

### Practice

{{item:p-col04r}}

{{item:p-rem20}}

{{item:p-herm}}

{{item:p-tworem}}

{{item:p-even}}` },
    "K1.1.6": { body: String.raw`$P'$ is a polynomial, so it has a derivative of its own. It is called the __second derivative__ and written $P''$. For $P(x)=x^4$ we get $P'(x)=4x^3$ and $P''(x)=12x^2$. We can go on, with $P'''$ and so on. After three steps the notation changes to $P^{(4)}$, $P^{(5)}$, and in general $P^{(k)}$.

What does $P''$ measure? It is the rate at which the slope changes. Where $P''$ is positive the slope is growing, and the curve bends upwards. Chapter K1.7 uses this. Here we need only an algebraic fact about it.

The coefficient of $h$ in $P(a+h)$ is $P'(a)$. What is the coefficient of $h^2$? Try $P(x)=x^4$:
$$(a+h)^4=a^4+4a^3h+6a^2h^2+4ah^3+h^4.$$
The second derivative at $a$ is $12a^2$, which is twice the coefficient $6a^2$. The third derivative is $24a$, which is six times the coefficient $4a$.

:::theorem thm-taylor | A polynomial in powers of x − a | Taylor coefficients; polynomial in powers of $x-a$
Let $P$ be a polynomial of degree $n$, and write it in powers of $x-a$:
$$P(x)=c_0+c_1(x-a)+\cdots+c_n(x-a)^n.$$
Then $c_k=\dfrac{P^{(k)}(a)}{k!}$. In particular $c_0=P(a)$, $c_1=P'(a)$ and $c_2=\tfrac12P''(a)$.
:::

__Proof.__ Take the derivative of both sides $k$ times and then put $x=a$. By {{ref:cor-chainpower}} the derivative of $(x-a)^m$ is $m(x-a)^{m-1}$. So the terms with a power below $k$ have become $0$. A term with a power above $k$ still has a factor $x-a$, which is $0$ at $a$. The term $c_k(x-a)^k$ has become $k(k-1)\cdots1\cdot c_k=k!\,c_k$. $\square$

To find one coefficient, then, you never have to rewrite the whole polynomial.

{{item:ex-shift}}

{{item:ex-aime86}}

{{item:c-second}}

### Practice

{{item:p-coef2}}

{{item:p-hmmt06}}

{{item:p-geo20}}

{{item:p-cuberem}}

{{item:p-flat}}` },
  },
  close: { body: String.raw`### What this chapter established

The derivative of a polynomial at $a$ is the coefficient of $h$ in $P(a+h)$ ({{ref:def-der}}), and it is the slope of the curve at $a$. The rules for powers, products and quotients ({{ref:thm-power}}, {{ref:thm-product}}, {{ref:thm-quotient}}) give it without expanding. The line with this slope through the point is the tangent line, and it leaves a double root ({{ref:thm-tangent}}). Read as a division, the same line is the remainder for $(x-a)^2$ ({{ref:thm-rem2}}). Taking more derivatives gives every coefficient in powers of $x-a$ ({{ref:thm-taylor}}).

### Signals to look for

- "Tangent to the curve at" a known point: the slope is the derivative there.
- A tangent line through a point off the curve: call the point of tangency $t$ and ask the tangent at $t$ to pass through the given point.
- Division by $(x-a)^2$, or a divisor with a repeated root: a value and a slope at $a$.
- A polynomial rewritten in powers of $x-a$, with one coefficient wanted: a derivative at $a$, divided by $k!$.
- A polynomial in factors, and its slope at a root: the product of the other factors.
- A sum such as $c_1+2c_2+3c_3+\cdots$ of weighted coefficients: the derivative at $1$.

### Where this goes next

A tangent line leaves a double root. Chapter K1.2 turns this around and uses $P=0$ and $P'=0$ together, to find numbers for which an equation has a double root, curves that touch each other, and factors that repeat. Chapter K1.3 studies the derivative of a polynomial that is known only through its roots.

### Reference cards

- [[derivative-rules]] The rules for powers, products and quotients, and the tangent line.
- [[polynomial-crt]] Joining remainders for divisors without a common root.
- [[binomial-theorem]] The expansion behind the power rule.
- [[factor-remainder-theorem]] The remainder for $x-a$, which this chapter extends to $(x-a)^2$.` },
  items: {
    "c-open": {
      kind: "checkpoint",
      q: String.raw`Expand $(3+h)^3$. What is the coefficient of $h$?`,
      answer: "27",
      solution: String.raw`$(3+h)^3=27+27h+9h^2+h^3$, so the coefficient is $27$. At $x=3$ the curve $y=x^3$ rises $27$ times as fast as $x$ grows.`,
    },
    "ex-limit": {
      kind: "example",
      slug: "1950-ahsme-40",
      title: String.raw`A chord that closes up`,
      solution: String.raw`The fraction $\dfrac{x^2-1}{x-1}$ is the slope of a chord. It joins the points of $y=x^2$ at $1$ and at $x$.

Write $x=1+h$. Then $x^2-1=2h+h^2$, and the fraction is
$$\frac{2h+h^2}h=2+h.$$
As $x$ approaches $1$, $h$ approaches $0$, and the slope approaches $2$. That is choice (D).

Putting $x=1$ into the fraction itself gives $\tfrac00$, which says nothing. The cancelling has to come first. Notice what the answer means: $2$ is the derivative of $x^2$ at $1$.`,
    },
    "ex-square": {
      kind: "example",
      title: String.raw`The derivative at every point`,
      problem: String.raw`Let $P(x)=x^2-3x+1$. Find $P'(a)$ for every $a$. Where does the curve have the slope $0$?`,
      solution: String.raw`Multiply out:
$$\begin{aligned}P(a+h)&=(a+h)^2-3(a+h)+1\\&=(a^2-3a+1)+(2a-3)h+h^2.\end{aligned}$$
The coefficient of $h$ is $2a-3$, so $P'(a)=2a-3$. At $a=2$ it is $1$, as we found before.

The slope is $0$ when $2a-3=0$, at $a=\tfrac32$. You know this point. It is the vertex of the parabola, halfway between the two roots $\tfrac{3\pm\sqrt5}2$. At the vertex the curve is level.`,
    },
    "c-mean": {
      kind: "checkpoint",
      q: String.raw`The derivative of $x^2$ at $3$ is $6$. What does that say?`,
      choices: [String.raw`From $x=3$ to $x=4$ the curve rises by $6$`, String.raw`Close to $x=3$, a small step $h$ to the right raises the curve by about $6h$`, String.raw`The curve passes through $(3,6)$`, String.raw`The chord from $x=0$ to $x=3$ has the slope $6$`],
      answer: "B",
      solution: String.raw`$(3+h)^2=9+6h+h^2$. For a small $h$ the term $h^2$ hardly counts, so the rise is about $6h$.

The tempting choice is (A). But from $3$ to $4$ the curve rises by $16-9=7$. The step $h=1$ is not small, and the term $h^2$ adds $1$. The derivative describes the curve at one point, not over a whole step.`,
    },
    "p-first": {
      kind: "practice",
      problem: String.raw`Let $P(x)=x^2+5x$. Find $P'(3)$ from the expansion of $P(3+h)$.`,
      answer: "11",
      solution: String.raw`$P(3+h)=9+6h+h^2+15+5h=24+11h+h^2$, so $P'(3)=11$.`,
    },
    "p-read": {
      kind: "practice",
      problem: String.raw`For some polynomial $P$, $P(4+h)=7-2h+9h^2-h^3$. Find $P(4)+P'(4)$.`,
      answer: "5",
      solution: String.raw`The constant term is $P(4)=7$, and the coefficient of $h$ is $P'(4)=-2$. The sum is $5$. The terms with $h^2$ and $h^3$ play no part.`,
    },
    "p-cube": {
      kind: "practice",
      problem: String.raw`Let $P(x)=2x^3$. Find $P'(-1)$.`,
      answer: "6",
      solution: String.raw`$2(-1+h)^3=2(-1+3h-3h^2+h^3)=-2+6h-\cdots$, so $P'(-1)=6$.`,
    },
    "p-chord": {
      kind: "practice",
      problem: String.raw`A chord joins the points of $y=x^2$ with $x=1$ and $x=5$. At which $x$ does the curve have the same slope as this chord?`,
      answer: "3",
      solution: String.raw`The chord has the slope $\dfrac{25-1}{5-1}=6$. The derivative of $x^2$ is $2x$, and $2x=6$ at $x=3$.

This is no accident. Between $x=p$ and $x=q$ the chord has the slope $\dfrac{q^2-p^2}{q-p}=p+q$, which is the slope of the curve at the midpoint $\tfrac{p+q}2$.`,
    },
    "p-utah19": {
      kind: "practice",
      slug: "2019-utah-state-math-contest-senior-2",
      answer: "B",
      prompt: String.raw`Enter the letter of your choice.`,
      solution: String.raw`Write $f(x)=a(x-x_1)(x-x_2)$ and expand at the root $x_1$:
$$f(x_1+h)=ah(x_1-x_2+h)=a(x_1-x_2)h+ah^2.$$
So $p=f'(x_1)=a(x_1-x_2)$. In the same way $f'(x_2)=a(x_2-x_1)=-p$, choice (B). The parabola goes through its two roots equally steeply, once down and once up.`,
    },
    "c-poly": {
      kind: "checkpoint",
      q: String.raw`Find the derivative of $x^4-6x^3+5x-9$.`,
      answer: "4x^3-18x^2+5",
      variable: "x",
      solution: String.raw`Term by term: $4x^3$, then $-6\cdot3x^2=-18x^2$, then $5$, then $0$.`,
    },
    "c-prod": {
      kind: "checkpoint",
      q: String.raw`A student says that the derivative of $x^2\cdot x^3$ is $2x\cdot3x^2=6x^3$. What is right?`,
      choices: [String.raw`The student is right`, String.raw`$5x^4$, because the product rule gives $2x\cdot x^3+x^2\cdot3x^2$`, String.raw`$6x^5$, because the exponents multiply`, String.raw`$2x+3x^2$, because the derivatives add`],
      answer: "B",
      solution: String.raw`The product is $x^5$, and its derivative is $5x^4$. The product rule agrees: $2x\cdot x^3+x^2\cdot3x^2=5x^4$.

Multiplying the two derivatives is the most common slip with this rule. It would pick an $h$ from both factors at once, and that term belongs to $h^2$.`,
    },
    "ex-factors": {
      kind: "example",
      title: String.raw`Only one term survives`,
      problem: String.raw`Let $P(x)=x(x-1)(x-2)\cdots(x-10)$. Find $P'(3)$.`,
      solution: String.raw`Multiplying out eleven factors would be hopeless. The product rule gives a sum of eleven terms, and in each of them one factor is replaced by $1$. What happens at $x=3$? Every term that still contains the factor $x-3$ is $0$. Only the term in which $x-3$ was replaced survives:
$$\begin{aligned}P'(3)&=(3)(2)(1)\cdot(-1)(-2)\cdots(-7)\\&=6\cdot(-5040)=-30{,}240.\end{aligned}$$

Remember the pattern, because Chapter K1.3 uses it all the time. If $P(x)=(x-r)Q(x)$, then $P'(r)=Q(r)$. At a root, the derivative is the product of the other factors.`,
    },
    "ex-hmmt02": {
      kind: "example",
      slug: "2002-hmmt-february-calculus-3",
      title: String.raw`Three products and one more`,
      solution: String.raw`Nobody asks for $f'(0)$, $g'(0)$ or $h'(0)$. What is wanted is
$$(fgh)'=f'gh+fg'h+fgh'.$$
Compare it with what is given. By the product rule $(gh)'=g'h+gh'$. Multiply it by the factor that is missing:
$$f\,(gh)'=fg'h+fgh'.$$
These are two of the three terms we want. The other two products work in the same way, and together
$$f(gh)'+g(hf)'+h(fg)'=2(fgh)'.$$
At $0$ the left side is $1\cdot4+2\cdot5+3\cdot6=32$, so $(fgh)'(0)=16$.

You could also solve three linear equations for $f'(0)$, $g'(0)$ and $h'(0)$. That works, but it finds three numbers nobody wanted. (Here $f$, $g$ and $h$ need not be polynomials. The product rule holds for all functions with a derivative, as Chapter K1.5 explains.)`,
    },
    "p-value": {
      kind: "practice",
      problem: String.raw`Let $P(x)=4x^5-3x^2+7x-2$. Find $P'(1)$.`,
      answer: "21",
      solution: String.raw`$P'(x)=20x^4-6x+7$, so $P'(1)=20-6+7=21$.`,
    },
    "p-hmmt08a": {
      kind: "practice",
      slug: "2008-hmmt-february-calculus-1",
      answer: "5050",
      solution: String.raw`$f'(x)=1+2x+3x^2+\cdots+100x^{99}$. At $x=1$ every power is $1$, so $f'(1)=1+2+\cdots+100=5050$.

In general $P'(1)$ adds up the exponents, each multiplied by its coefficient. Chapter K1.9 turns this into a method.`,
    },
    "p-prodval": {
      kind: "practice",
      problem: String.raw`Let $P(x)=(x^2+1)(x^3-2)$. Find $P'(2)$ without multiplying out.`,
      answer: "84",
      solution: String.raw`$P'(x)=2x(x^3-2)+(x^2+1)\cdot3x^2$. At $x=2$ this is $4\cdot6+5\cdot12=84$.`,
    },
    "p-hmmt10a": {
      kind: "practice",
      slug: "2010-hmmt-february-calculus-1",
      answer: "50",
      solution: String.raw`Taking the derivative lowers the degree. So $p(x)$ must have the same leading term as the right side, and $p(x)=x^2+bx+c$. Then
$$p(x)-p'(x)=x^2+(b-2)x+(c-b).$$
Comparing with $x^2+2x+1$ gives $b=4$ and $c=5$. So $p(5)=25+20+5=50$.`,
    },
    "p-ratio": {
      kind: "practice",
      problem: String.raw`Let $P(x)=(x-1)(x-2)(x-3)\cdots(x-12)$. Find $\dfrac{P'(5)}{P'(9)}$.`,
      answer: "1/2",
      solution: String.raw`At a root only one term of the product rule survives ({{ref:ex-factors}}). At $5$ the other factors are $4,3,2,1$ and $-1,\dots,-7$. At $9$ they are $8,7,\dots,1$ and $-1,-2,-3$. So
$$\frac{P'(5)}{P'(9)}=\frac{4!\cdot(-1)^7\,7!}{8!\cdot(-1)^3\,3!}=\frac{24\cdot5040}{40{,}320\cdot6}=\frac12.$$`,
    },
    "p-trinomial": {
      kind: "practice",
      problem: String.raw`When $(1+x+x^2)^{10}$ is multiplied out, it becomes $c_0+c_1x+c_2x^2+\cdots+c_{20}x^{20}$. Find $c_1+2c_2+3c_3+\cdots+20c_{20}$.`,
      answer: "590490",
      solution: String.raw`The sum is the derivative at $x=1$, because the derivative of $c_kx^k$ is $kc_kx^{k-1}$. By {{ref:cor-chainpower}} the derivative is $10(1+x+x^2)^9(1+2x)$. At $x=1$ this is $10\cdot3^9\cdot3=10\cdot3^{10}=590{,}490$.`,
    },
    "p-square": {
      kind: "practice",
      problem: String.raw`$P$ is a polynomial that is not constant, and $P'(x)^2=4P(x)$ for all $x$. Also $P(0)=9$ and $P'(0)>0$. Find $P(1)$.`,
      answer: "16",
      solution: String.raw`If $P$ has degree $n$, the two sides have the degrees $2(n-1)$ and $n$, so $n=2$. Let $P(x)=ax^2+bx+c$. Then $(2ax+b)^2=4ax^2+4bx+4c$. Comparing the coefficients of $x^2$ gives $4a^2=4a$, so $a=1$. The constant terms give $b^2=4c$.

From $P(0)=9$ we get $c=9$ and $b=\pm6$, and $P'(0)=b>0$ gives $b=6$. So $P(x)=(x+3)^2$ and $P(1)=16$.`,
    },
    "ex-hyper": {
      kind: "example",
      slug: "2006-columbus-state-tournament-40",
      title: String.raw`The line that touches a hyperbola`,
      solution: String.raw`The curve is $y=\tfrac6x$, and its derivative is $-\tfrac6{x^2}$. At $x=3$ the slope is $-\tfrac23$. So the tangent line is
$$y=2-\tfrac23(x-3)=4-\tfrac23x.$$
It meets the axes at $A(6,0)$ and $B(0,4)$, and the area is $\tfrac12\cdot6\cdot4=12$, choice (A).

Look at the numbers $6$ and $4$. They are twice the coordinates of $P(3,2)$, so $P$ is the midpoint of $AB$. Is that always so? At the point $\left(t,\tfrac kt\right)$ of $y=\tfrac kx$ the tangent is
$$y=\frac kt-\frac k{t^2}(x-t)=\frac{2k}t-\frac k{t^2}x.$$
It meets the axes at $x=2t$ and at $y=\tfrac{2k}t$. So the point of tangency is always the midpoint, and the triangle always has the area $2k$. {{ref:fig:hyper}} shows two of these triangles.

{{fig:hyper}}`,
    },
    "ex-level": {
      kind: "example",
      title: String.raw`Where a fraction levels off`,
      problem: String.raw`For which $x$ does the curve $y=\dfrac x{x^2+1}$ have a horizontal tangent line? How high is the curve there?`,
      solution: String.raw`By the quotient rule
$$y'=\frac{1\cdot(x^2+1)-x\cdot2x}{(x^2+1)^2}=\frac{1-x^2}{(x^2+1)^2}.$$
A fraction is $0$ when its top is $0$, so $x=\pm1$. The heights are $\tfrac12$ and $-\tfrac12$.

You may have met these numbers. Since $(x-1)^2\ge0$, we have $x^2+1\ge2x$, so $y\le\tfrac12$ always. The curve turns around exactly where the inequality becomes an equality. Chapter K1.6 uses this idea to find largest and smallest values.`,
    },
    "p-recip": {
      kind: "practice",
      problem: String.raw`Let $f(x)=\dfrac3{x^2}$. Find $f'(2)$.`,
      answer: "-3/4",
      solution: String.raw`$f(x)=3x^{-2}$, so $f'(x)=-6x^{-3}$ and $f'(2)=-\tfrac68=-\tfrac34$.`,
    },
    "p-quot": {
      kind: "practice",
      problem: String.raw`Let $f(x)=\dfrac{2x+3}{x-1}$. Find $f'(2)$.`,
      answer: "-5",
      solution: String.raw`$f'(x)=\dfrac{2(x-1)-(2x+3)}{(x-1)^2}=\dfrac{-5}{(x-1)^2}$, so $f'(2)=-5$.

The top is a constant. For $\dfrac{ax+b}{cx+d}$ it is always $ad-bc$.`,
    },
    "p-slope5": {
      kind: "practice",
      problem: String.raw`Let $f(x)=\dfrac{3x+1}{x+2}$. Find the sum of all $x$ for which $f'(x)=5$.`,
      answer: "-4",
      solution: String.raw`$f'(x)=\dfrac{3(x+2)-(3x+1)}{(x+2)^2}=\dfrac5{(x+2)^2}$. This is $5$ when $(x+2)^2=1$, so $x=-1$ or $x=-3$. The sum is $-4$.`,
    },
    "p-smt22": {
      kind: "practice",
      slug: "2022-smt-general-13",
      answer: "1",
      solution: String.raw`By {{ref:ex-hyper}} the tangent to $y=\tfrac kx$ cuts off a triangle of area $2k$, wherever the point of tangency is. Here every triangle has the area $4044$. So the ratio of two areas is always $1$, and the expected ratio is $1$. The random choice does not matter.`,
    },
    "p-point": {
      kind: "practice",
      problem: String.raw`Two lines through the point $(4,2)$ are tangent to the curve $y=\dfrac{12}x$. Find the sum of their slopes.`,
      answer: "-2",
      solution: String.raw`The tangent at $x=t$ is $y=\tfrac{24}t-\tfrac{12}{t^2}x$ ({{ref:ex-hyper}}). It goes through $(4,2)$ when $2=\tfrac{24}t-\tfrac{48}{t^2}$, so $t^2-12t+24=0$.

With $u=\tfrac1t$ the equation is $24u^2-12u+1=0$, so the two values of $u$ have the sum $\tfrac12$ and the product $\tfrac1{24}$. The slopes are $-12u^2$, and their sum is
$$-12\left(\frac14-\frac2{24}\right)=-12\cdot\frac16=-2.$$`,
    },
    "ex-cubic": {
      kind: "example",
      title: String.raw`A tangent that comes back`,
      problem: String.raw`The tangent line to $y=x^3$ at $x=1$ meets the curve at one more point. Find that point.`,
      solution: String.raw`The slope at $1$ is $3$, so the line is $y=1+3(x-1)=3x-2$. The meeting points satisfy $x^3-3x+2=0$. We already know the double root $1$. The three roots have the sum $0$, because there is no $x^2$ term, so the third root is $-2$. The point is $(-2,-8)$.

{{fig:again}}

In {{ref:fig:again}} the line touches the curve at $(1,1)$ and crosses it at $(-2,-8)$. A tangent line may well meet its curve somewhere else. The same steps with $a$ in place of $1$ show that the tangent at $x=a$ always comes back at $x=-2a$.`,
    },
    "c-once": {
      kind: "checkpoint",
      q: String.raw`Which statement about tangent lines is true?`,
      choices: [String.raw`A line that meets a curve at only one point is tangent to it`, String.raw`A tangent line never crosses the curve`, String.raw`A tangent line may meet the curve again at another point`, String.raw`Every point of a polynomial curve has two tangent lines`],
      answer: "C",
      solution: String.raw`The tangent to $y=x^3$ at $(1,1)$ meets the curve again at $(-2,-8)$, as {{ref:ex-cubic}} shows.

Choice (A) is the usual idea of a tangent, and it is right for circles. But the vertical line $x=1$ meets the parabola $y=x^2$ only once, and it crosses it. Choice (B) fails too. The tangent to $y=x^3$ at $0$ is the $x$-axis, and the curve passes through it.`,
    },
    "ex-off": {
      kind: "example",
      title: String.raw`Two tangents from one point`,
      problem: String.raw`Find all lines through $(1,-3)$ that are tangent to the parabola $y=x^2$.`,
      solution: String.raw`The tangent at $x=t$ is $y=t^2+2t(x-t)=2tx-t^2$. It passes through $(1,-3)$ when $-3=2t-t^2$, that is,
$$t^2-2t-3=(t-3)(t+1)=0.$$
For $t=3$ the line is $y=6x-9$. For $t=-1$ it is $y=-2x-1$. {{ref:fig:two}} shows both.

{{fig:two}}

Be careful with the point you put into the formula. $(1,-3)$ is not on the curve, so $x=1$ must not be used for the slope. The slope comes from $t$.`,
    },
    "ex-amc14": {
      kind: "example",
      slug: "2014-amc-12b-17",
      title: String.raw`The slopes between two tangents`,
      solution: String.raw`Turn a line around $Q$. As long as it misses the parabola its slope is between $r$ and $s$. So at $r$ and at $s$ the line just touches.

The tangent at $x=t$ is $y=2tx-t^2$. It passes through $(20,14)$ when $14=40t-t^2$, so
$$t^2-40t+14=0.$$
The two values of $t$ add up to $40$. The slopes are $2t$, so they add up to $80$, choice (E).

With a discriminant you would take $y=14+m(x-20)$, ask when $x^2-mx+20m-14=0$ has discriminant $0$, and get $m^2-80m+56=0$. That is just as good here. For a cubic, only the first way is still easy.`,
    },
    "p-col04": {
      kind: "practice",
      slug: "2004-columbus-state-tournament-49",
      answer: "E",
      prompt: String.raw`Enter the letter of your choice.`,
      solution: String.raw`The slope at $x=1$ is $2$, so the tangent is $y=1+2(x-1)=2x-1$. It meets the $y$-axis at $-1$, choice (E).`,
    },
    "p-utah18": {
      kind: "practice",
      slug: "2018-utah-state-math-contest-senior-30",
      answer: "C",
      prompt: String.raw`Enter the letter of your choice.`,
      solution: String.raw`A line through $P$ that has a slope meets the parabola where a quadratic equation has the root $1$. There is no second point exactly when $1$ is a double root, so the line must be the tangent. Its slope is $2\cdot1=2$, choice (c).`,
    },
    "p-yint": {
      kind: "practice",
      problem: String.raw`The tangent line to $y=x^3-x$ at $x=2$ meets the $y$-axis at $(0,b)$. Find $b$.`,
      answer: "-16",
      solution: String.raw`The point is $(2,6)$, and the slope is $3\cdot4-1=11$. So the line is $y=6+11(x-2)$, and $b=6-22=-16$.`,
    },
    "p-hmmt05": {
      kind: "practice",
      slug: "2005-hmmt-february-calculus-1",
      answer: "1",
      solution: String.raw`$f'(x)=3x^2+a$. Parallel lines have equal slopes, so $3a^2+a=3b^2+a$ and $a^2=b^2$. Since $a\ne b$, we get $b=-a$. Then $f(1)=1+a+b=1$.`,
    },
    "p-hmmt08b": {
      kind: "practice",
      slug: "2008-hmmt-february-calculus-2",
      answer: "13",
      solution: String.raw`Let the line touch the curve at $x=t$. The slope there is $3t^2+1$. A line through the origin has the height $t\cdot(\text{slope})$ at $x=t$, so
$$t^3+t+16=t(3t^2+1).$$
This gives $2t^3=16$ and $t=2$. The slope is $3\cdot4+1=13$.`,
    },
    "p-from1": {
      kind: "practice",
      problem: String.raw`Find the sum of the slopes of all lines through $(1,0)$ that are tangent to $y=x^3$.`,
      answer: "27/4",
      solution: String.raw`The tangent at $x=t$ is $y=t^3+3t^2(x-t)$. It passes through $(1,0)$ when $0=t^3+3t^2(1-t)=3t^2-2t^3$. So $t=0$ or $t=\tfrac32$.

The slopes are $0$ and $3\cdot\tfrac94=\tfrac{27}4$. The line with the slope $0$ is the $x$-axis. It counts, because it is the tangent at the origin. The sum is $\tfrac{27}4$.`,
    },
    "ex-hundred": {
      kind: "example",
      title: String.raw`A high power`,
      problem: String.raw`Find the remainder when $x^{100}$ is divided by $(x-1)^2$.`,
      solution: String.raw`$P(1)=1$ and $P'(x)=100x^{99}$, so $P'(1)=100$. The remainder is $1+100(x-1)=100x-99$.

Long division would take $99$ steps. The binomial theorem does as well as the derivative here: write $x=1+h$ and keep $1+100h$. It is the same calculation.`,
    },
    "ex-col19": {
      kind: "example",
      slug: "2019-columbus-state-tournament-6",
      title: String.raw`Recognizing the square`,
      solution: String.raw`The divisor is $x^2-2x+1=(x-1)^2$. So we need $P(1)$ and $P'(1)$:
$$P(1)=1-4+6-3=0,$$
$$P'(1)=4-12+12-3=1.$$
The remainder is $0+1\cdot(x-1)=x-1$, choice (B).

The derivative helps only because the divisor is a square. For the divisor $(x-1)(x-2)$ you would use the two values $P(1)$ and $P(2)$ instead.`,
    },
    "ex-join": {
      kind: "example",
      title: String.raw`Three facts for three coefficients`,
      problem: String.raw`Find the remainder when $x^{50}$ is divided by $(x-1)^2(x+1)$.`,
      solution: String.raw`Let $R(x)$ be the remainder, of degree at most $2$. Then $x^{50}-R(x)$ has the factor $(x-1)^2$, so $R$ has the same value and the same slope at $1$ as $x^{50}$. That gives $R(1)=1$ and $R'(1)=50$. At $-1$ the value is the same too, so $R(-1)=1$.

Build $R$ so that the first two facts hold by themselves:
$$R(x)=1+50(x-1)+c(x-1)^2.$$
At $-1$ we need $1-100+4c=1$, so $c=25$. Therefore
$$R(x)=1+50(x-1)+25(x-1)^2=25x^2-24.$$

Start with the repeated root, as we did here, and the last coefficient takes one step. With $R=px^2+qx+r$ you would have to solve three equations together.`,
    },
    "c-facts": {
      kind: "checkpoint",
      q: String.raw`You want the remainder when $P(x)$ is divided by $(x-2)^2(x-5)$. Which facts about $P$ do you need?`,
      choices: [String.raw`$P(2)$ and $P(5)$`, String.raw`$P(2)$, $P'(2)$ and $P(5)$`, String.raw`$P(2)$, $P'(2)$, $P(5)$ and $P'(5)$`, String.raw`$P'(2)$ and $P'(5)$`],
      answer: "B",
      solution: String.raw`The divisor has the degree $3$, so the remainder has three coefficients and needs three facts. The double root $2$ gives a value and a slope, and the simple root $5$ gives a value.

Choice (A) is tempting, because it is what you do when the roots are different. But two values leave one coefficient free: adding $c(x-2)(x-5)$ changes neither value.`,
    },
    "p-col04r": {
      kind: "practice",
      slug: "2004-columbus-state-tournament-29",
      answer: "D",
      prompt: String.raw`Enter the letter of your choice.`,
      solution: String.raw`The divisor is $(x-1)^2$. Here $P(1)=1-5+14-15+10=5$ and $P'(1)=4-15+28-15=2$. The remainder is $5+2(x-1)=2x+3$, choice (D).`,
    },
    "p-rem20": {
      kind: "practice",
      problem: String.raw`Find the remainder when $x^{20}+3x^5$ is divided by $(x+1)^2$.`,
      answer: "-5x-7",
      variable: "x",
      solution: String.raw`$P(-1)=1-3=-2$. Since $P'(x)=20x^{19}+15x^4$, $P'(-1)=-20+15=-5$. The remainder is $-2-5(x+1)=-5x-7$.`,
    },
    "p-herm": {
      kind: "practice",
      problem: String.raw`$P$ is a polynomial of degree at most $3$ with $P(0)=1$, $P'(0)=2$, $P(1)=3$ and $P'(1)=0$. Find $P(2)$.`,
      answer: "-3",
      solution: String.raw`The value and slope at $0$ give $P(x)=1+2x+ax^2+bx^3$. At $1$: $3+a+b=3$ and $2+2a+3b=0$. So $a=-b$ and $b=-2$, $a=2$. Then $P(2)=1+4+8-16=-3$.`,
    },
    "p-tworem": {
      kind: "practice",
      problem: String.raw`$P$ has degree at most $3$. It leaves the remainder $5x-3$ on division by $(x-1)^2$ and the remainder $-3x+1$ on division by $(x+1)^2$. Find $P(3)$.`,
      answer: "40",
      solution: String.raw`The remainders are tangent lines, so they give values and slopes: $P(1)=2$, $P'(1)=5$, $P(-1)=4$ and $P'(-1)=-3$. Let $P(x)=ax^3+bx^2+cx+d$.

Adding and subtracting the two values gives $b+d=3$ and $a+c=-1$. Adding and subtracting the two slopes gives $3a+c=1$ and $4b=8$. So $b=2$, $d=1$, $a=1$ and $c=-2$. Then $P(x)=x^3+2x^2-2x+1$ and $P(3)=27+18-6+1=40$.`,
    },
    "p-even": {
      kind: "practice",
      problem: String.raw`Find the remainder when $x^{2026}$ is divided by $(x^2-1)^2$.`,
      answer: "1013x^2-1012",
      variable: "x",
      solution: String.raw`The divisor is $(x-1)^2(x+1)^2$, so the remainder $R$ has degree at most $3$ and shares the value and slope of $x^{2026}$ at $1$ and at $-1$.

Replacing $x$ by $-x$ changes neither $x^{2026}$ nor the divisor, so it does not change the remainder either. So $R$ is even: $R(x)=ax^2+b$. At $1$ we need $a+b=1$ and $2a=2026$. So $a=1013$ and $b=-1012$.

You can also see this with $y=x^2$: the remainder of $y^{1013}$ on division by $(y-1)^2$ is $1+1013(y-1)$.`,
    },
    "ex-shift": {
      kind: "example",
      title: String.raw`The whole polynomial, rewritten`,
      problem: String.raw`Write $P(x)=2x^3-5x^2+x+3$ in powers of $x-2$.`,
      solution: String.raw`Take the derivatives one after the other, each at $2$:
$$\begin{aligned}P(2)&=16-20+2+3=1,\\P'(x)&=6x^2-10x+1,&P'(2)&=5,\\P''(x)&=12x-10,&P''(2)&=14,\\P'''(x)&=12.\end{aligned}$$
Divide by $1,1,2,6$:
$$P(x)=1+5(x-2)+7(x-2)^2+2(x-2)^3.$$
Check at $x=0$: $1-10+28-16=3$, which is right.

If you want every coefficient, dividing by $x-2$ again and again is about as fast. The derivative is the better tool when you want only one.`,
    },
    "ex-aime86": {
      kind: "example",
      slug: "1986-aime-11",
      title: String.raw`One coefficient out of eighteen`,
      solution: String.raw`Here $y=x+1=x-(-1)$, so the question asks for the coefficient of $(x+1)^2$. By {{ref:thm-taylor}}
$$a_2=\tfrac12P''(-1).$$
A term $(-1)^kx^k$ has the second derivative $(-1)^kk(k-1)x^{k-2}$. At $x=-1$ the signs cancel: $(-1)^k(-1)^{k-2}=1$. So each term gives $k(k-1)$, and
$$a_2=\sum_{k=2}^{17}\frac{k(k-1)}2=\sum_{k=2}^{17}\binom k2=\binom{18}3=816.$$
The last sum is the hockey-stick identity.

Another good way is to sum the geometric series first, which gives $\dfrac{1-(y-1)^{18}}y$, and to read off a binomial coefficient. That uses a trick that fits this polynomial. The derivative works for any polynomial.`,
    },
    "c-second": {
      kind: "checkpoint",
      q: String.raw`Let $P(x)=x^5-2x^3$. Find $P''(1)$.`,
      answer: "8",
      solution: String.raw`$P'(x)=5x^4-6x^2$ and $P''(x)=20x^3-12x$, so $P''(1)=8$.`,
    },
    "p-coef2": {
      kind: "practice",
      problem: String.raw`The polynomial $x^4$ is written in powers of $x-3$. What is the coefficient of $(x-3)^2$?`,
      answer: "54",
      solution: String.raw`$\tfrac12P''(3)=\tfrac12\cdot12\cdot9=54$. The binomial theorem agrees: $(3+h)^4$ has the term $6\cdot9h^2$.`,
    },
    "p-hmmt06": {
      kind: "practice",
      slug: "2006-hmmt-february-calculus-1",
      answer: "1/18",
      solution: String.raw`Let $f$ have degree $n$ and leading coefficient $c$. The right side has the degree $(n-1)+(n-2)$, and $f$ is not $0$. So $n=2n-3$ and $n=3$.

The leading terms of $f'$ and $f''$ are $3cx^2$ and $6cx$. Their product is $18c^2x^3$, so $c=18c^2$ and $c=\tfrac1{18}$. For example, $f(x)=\tfrac{x^3}{18}$ works.`,
    },
    "p-geo20": {
      kind: "practice",
      problem: String.raw`The polynomial $1+x+x^2+\cdots+x^{20}$ is written in powers of $x-1$. What is the coefficient of $(x-1)^2$?`,
      answer: "1330",
      solution: String.raw`It is $\tfrac12P''(1)=\sum_{k=2}^{20}\tfrac{k(k-1)}2=\sum_{k=2}^{20}\binom k2=\binom{21}3=1330$.`,
    },
    "p-cuberem": {
      kind: "practice",
      problem: String.raw`Find the remainder when $x^{10}$ is divided by $(x-1)^3$.`,
      answer: "45x^2-80x+36",
      variable: "x",
      solution: String.raw`The remainder is the part of $x^{10}$ with powers of $x-1$ below the third:
$$\begin{aligned}&1+10(x-1)+\tfrac{10\cdot9}2(x-1)^2\\&\quad=1+10x-10+45x^2-90x+45\\&\quad=45x^2-80x+36.\end{aligned}$$`,
    },
    "p-flat": {
      kind: "practice",
      problem: String.raw`$P$ is a polynomial of degree $4$ with leading coefficient $1$. Also $P(2)=1$ and $P'(2)=P''(2)=P'''(2)=0$. Find $P(5)$.`,
      answer: "82",
      solution: String.raw`In powers of $x-2$ the coefficients of the first, second and third power are all $0$. So $P(x)=1+(x-2)^4$, and $P(5)=1+81=82$.`,
    },
    "r-slope": {
      kind: "practice",
      problem: String.raw`Let $P(x)=3x^4-x^2+6$. Find $P'(-2)$.`,
      answer: "-92",
      solution: String.raw`$P'(x)=12x^3-2x$, so $P'(-2)=-96+4=-92$.`,
    },
    "r-level": {
      kind: "practice",
      problem: String.raw`The parabola $y=x^2-6x+11$ has one horizontal tangent line, $y=c$. Find $c$.`,
      answer: "2",
      solution: String.raw`The slope $2x-6$ is $0$ at $x=3$, and the height there is $9-18+11=2$.`,
    },
    "r-fact": {
      kind: "practice",
      problem: String.raw`Let $P(x)=x(x+1)(x+2)(x+3)(x+4)(x+5)(x+6)$. Find $P'(0)$.`,
      answer: "720",
      solution: String.raw`At the root $0$ the derivative is the product of the other factors, $1\cdot2\cdot3\cdot4\cdot5\cdot6=720$.`,
    },
    "r-rem7": {
      kind: "practice",
      problem: String.raw`Find the remainder when $x^7-x$ is divided by $(x-1)^2$.`,
      answer: "6x-6",
      variable: "x",
      solution: String.raw`$P(1)=0$ and $P'(1)=7-1=6$, so the remainder is $6(x-1)=6x-6$.`,
    },
    "r-tri": {
      kind: "practice",
      problem: String.raw`Two lines through $(0,-4)$ are tangent to $y=x^2$. Find the area of the triangle formed by $(0,-4)$ and the two points of tangency.`,
      answer: "16",
      solution: String.raw`The tangent at $t$ is $y=2tx-t^2$. It passes through $(0,-4)$ when $t^2=4$, so the points of tangency are $(2,4)$ and $(-2,4)$. The triangle has the base $4$ and the height $8$, so its area is $16$.`,
    },
    "r-frac": {
      kind: "practice",
      problem: String.raw`At which positive $x$ does $y=\dfrac x{x^2+4}$ have a horizontal tangent line?`,
      answer: "2",
      solution: String.raw`The top of the derivative is $(x^2+4)-2x^2=4-x^2$, which is $0$ at $x=2$.`,
    },
    "r-again": {
      kind: "practice",
      problem: String.raw`The tangent line to $y=x^3-3x^2+x$ at $x=2$ meets the curve again at $x=c$. Find $c$.`,
      answer: "-1",
      solution: String.raw`Subtracting the line changes only the terms of degree $1$ and $0$. So the three roots still have the sum $3$. The root $2$ counts twice, so $c=3-4=-1$.`,
    },
    "r-quad": {
      kind: "practice",
      problem: String.raw`$P$ is a quadratic polynomial with $P(1)=2$, $P'(1)=3$ and $P(3)=20$. Find $P(0)$.`,
      answer: "2",
      solution: String.raw`Write $P(x)=2+3(x-1)+c(x-1)^2$. Then $P(3)=8+4c=20$, so $c=3$. So $P(0)=2-3+3=2$.`,
    },
    "r-coef3": {
      kind: "practice",
      problem: String.raw`The polynomial $x^5+x^4$ is written in powers of $x-1$. What is the coefficient of $(x-1)^3$?`,
      answer: "14",
      solution: String.raw`With $x=1+h$ the coefficient of $h^3$ is $\binom53+\binom43=10+4=14$. With derivatives, $\tfrac16(60+24)=14$.`,
    },
    "r-sumder": {
      kind: "practice",
      problem: String.raw`A polynomial $P$ satisfies $P(x)+P'(x)=x^3+5x^2+6x+3$. Find $P(1)$.`,
      answer: "6",
      solution: String.raw`$P$ has the leading term $x^3$. Let $P(x)=x^3+bx^2+cx+d$. Then $P+P'$ has the coefficients $b+3$, $c+2b$ and $d+c$. So $b=2$, $c=2$ and $d=1$, and $P(1)=1+2+2+1=6$.`,
    },
    "r-mid": {
      kind: "practice",
      problem: String.raw`The tangent lines to $y=x^2$ at $x=p$ and at $x=q$ meet at one point, where $p\ne q$. Prove that its $x$-coordinate is $\dfrac{p+q}2$, and find its $y$-coordinate.`,
      proof: true,
      solution: String.raw`The lines are $y=2px-p^2$ and $y=2qx-q^2$. Setting them equal gives $2(p-q)x=p^2-q^2$. Since $p\ne q$, we may divide by $2(p-q)$ and get $x=\tfrac{p+q}2$.

Then $y=2p\cdot\tfrac{p+q}2-p^2=pq$. So the lines meet at $\left(\tfrac{p+q}2,pq\right)$.`,
    },
    "r-common": {
      kind: "practice",
      problem: String.raw`$P$ has degree at most $2$, and $x^{40}-P(x)$ is divisible by $x(x-1)^2$. Find $P(3)$.`,
      answer: "237",
      solution: String.raw`$P$ agrees with $x^{40}$ in the value at $0$ and in the value and the slope at $1$. So $P(0)=0$, $P(1)=1$ and $P'(1)=40$. Write $P(x)=1+40(x-1)+c(x-1)^2$. At $0$: $1-40+c=0$, so $c=39$. Then $P(3)=1+80+156=237$.`,
    },
    "ch-perp": {
      kind: "practice",
      problem: String.raw`From a point on the line $3x+4y=5$, the two tangent lines to $y=x^2$ are perpendicular to each other. Find the $x$-coordinate of the point.`,
      answer: "2",
      solution: String.raw`The tangents that touch at $p$ and $q$ have the slopes $2p$ and $2q$, and they meet at $\left(\tfrac{p+q}2,pq\right)$ ({{ref:r-mid}}). They are perpendicular when $4pq=-1$, so the point has $y=pq=-\tfrac14$. On the given line, $3x=5+1=6$ and $x=2$.

Such a point has two tangents: from $(2,-\tfrac14)$ we need $t^2-4t-\tfrac14=0$, which has two real roots.`,
    },
    "ch-area": {
      kind: "practice",
      problem: String.raw`The tangent lines to $y=x^2$ at $A$ and $B$ meet at $C$. Triangle $ABC$ has the area $54$. What is the difference between the $x$-coordinates of $A$ and $B$?`,
      answer: "6",
      solution: String.raw`Let $A=(p,p^2)$ and $B=(q,q^2)$ with $d=q-p>0$. Then $C=\left(\tfrac{p+q}2,pq\right)$, so $C$ lies exactly below the midpoint $M$ of $AB$. The height of $M$ is $\tfrac{p^2+q^2}2$, so
$$CM=\frac{p^2+q^2}2-pq=\frac{d^2}2.$$
The vertical segment $CM$ cuts the triangle into two parts with the widths $\tfrac d2$ each. The area is $\tfrac12\cdot\tfrac{d^2}2\cdot d=\tfrac{d^3}4$.

So $d^3=216$ and $d=6$. The area depends only on $d$, not on where the points are. {{ref:fig:tritan}} shows one position.

{{fig:tritan}}`,
    },
    "ch-chain": {
      kind: "practice",
      problem: String.raw`Start at the point $P_1=(1,1)$ of the curve $y=x^3$. The tangent line at $P_1$ meets the curve again at $P_2$, the tangent line at $P_2$ meets it again at $P_3$, and so on. How many of the points $P_1,P_2,\dots,P_{20}$ have an $x$-coordinate between $-1000$ and $1000$?`,
      answer: "10",
      solution: String.raw`The tangent at $x=a$ meets the curve where $x^3-a^3-3a^2(x-a)=0$. There is no $x^2$ term, so the roots have the sum $0$. Since $a$ is a double root, the third root is $-2a$.

So each step multiplies the $x$-coordinate by $-2$, and $P_n$ has $x=(-2)^{n-1}$. We need $2^{n-1}<1000$, so $n-1\le9$. That gives $10$ points.`,
    },
    "ch-div": {
      kind: "practice",
      problem: String.raw`Let $n$ be a positive whole number. The polynomial $nx^{n+1}-(n+1)x^n+1$ is divided by $(x-1)^3$. For which $n$ is the remainder $210(x-1)^2$?`,
      answer: "20",
      hints: [String.raw`How many of the first three coefficients in powers of $x-1$ are zero?`],
      solution: String.raw`Let $P(x)=nx^{n+1}-(n+1)x^n+1$. Then $P(1)=n-(n+1)+1=0$. Also
$$P'(x)=n(n+1)x^n-n(n+1)x^{n-1},$$
so $P'(1)=0$. And $P''(x)=n(n+1)\bigl(nx^{n-1}-(n-1)x^{n-2}\bigr)$, so $P''(1)=n(n+1)$.

By {{ref:thm-taylor}} the remainder is $\tfrac{n(n+1)}2(x-1)^2$. So $n(n+1)=420$ and $n=20$.

The polynomial is not as strange as it looks. It is $(x-1)^2$ times $1+2x+3x^2+\cdots+nx^{n-1}$, and that sum has the value $\tfrac{n(n+1)}2$ at $1$.`,
    },
    "ch-three": {
      kind: "practice",
      problem: String.raw`$P$ is a polynomial of degree $5$. $P(x)+1$ is divisible by $(x-1)^3$, and $P(x)-1$ is divisible by $(x+1)^3$. Find $P(2)$.`,
      answer: "-23/4",
      hints: [String.raw`What do the two conditions say about $P'$?`],
      solution: String.raw`At $1$ the polynomial $P+1$ has the value $0$, the first derivative $0$ and the second derivative $0$. So $P'(1)=P''(1)=0$, and $P'$ is divisible by $(x-1)^2$. In the same way $P'$ is divisible by $(x+1)^2$. Since $P'$ has the degree $4$,
$$P'(x)=c(x-1)^2(x+1)^2=c(x^4-2x^2+1).$$
Which polynomial has this derivative? Read the power rule backwards:
$$P(x)=c\left(\frac{x^5}5-\frac{2x^3}3+x\right)+d.$$
At $1$ the bracket is $\tfrac15-\tfrac23+1=\tfrac8{15}$, and at $-1$ it is $-\tfrac8{15}$. So $P(1)=-1$ and $P(-1)=1$ give $d=0$ and $c=-\tfrac{15}8$.

At $2$ the bracket is $\tfrac{32}5-\tfrac{16}3+2=\tfrac{46}{15}$, so $P(2)=-\tfrac{15}8\cdot\tfrac{46}{15}=-\tfrac{23}4$.`,
    },
  },
  review: { title: "Review Problems", items: ["r-slope", "r-level", "r-fact", "r-rem7", "r-tri", "r-frac", "r-again", "r-quad", "r-coef3", "r-sumder", "r-mid", "r-common"] },
  challenge: { title: "Challenge Problems", items: ["ch-perp", "ch-area", "ch-chain", "ch-div", "ch-three"] },
  marks: { hard: ["p-even", "ch-chain", "ch-div"], veryHard: ["ch-three"] },
};
